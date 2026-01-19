
  import { useState, useEffect, useRef } from 'react';
  import { supabase } from '../lib/supabaseClient';
  import { Student, ClassResource, SessionEvent } from '../types/classSession';
  import { useAuth } from '../contexts/AuthContext';

  export function useClassSession(batchId: string) {
    const { user, profile } = useAuth();
    
    // State
    const [students, setStudents] = useState<Student[]>([]);
    const [resources, setResources] = useState<ClassResource[]>([]);
    const [events, setEvents] = useState<SessionEvent[]>([]);
    const [isConnected, setIsConnected] = useState(false);
    const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
    const [sessionId, setSessionId] = useState<string | null>(null);
    
    const channelRef = useRef<any>(null);

    // ============================================
    // FETCH SESSION START TIME
    // ============================================
    const fetchSessionStartTime = async () => {
      if (!batchId) return;

      const { data, error } = await supabase
        .from('class_sessions')
        .select('id, started_at')
        .eq('batch_id', batchId)
        .eq('is_active', true)
        .maybeSingle();

      if (error) {
        console.error('[useClassSession] Error fetching session:', error);
        return;
      }

      if (data) {
        setSessionStartTime(new Date(data.started_at));
        setSessionId(data.id);
        console.log('[useClassSession] Session started at:', data.started_at);
      }
    };

    // ============================================
    // FETCH ALL ENROLLED STUDENTS WITH ATTENDANCE
    // ============================================
    const fetchStudentsWithAttendance = async () => {
      if (!batchId) return;

      try {
        console.log('[useClassSession] Fetching students for batch:', batchId);

        // Get all enrolled students from batch_enrollments with user_profiles
        const { data: enrollmentData, error: enrollError } = await supabase
          .from('batch_enrollments')
          .select(`
            student_id,
            students!inner (
              id,
              name,
              avatar_url,
              user_id
            )
          `)
          .eq('batch_id', batchId)
          .eq('status', 'active');

        if (enrollError) {
          console.error('[useClassSession] Error fetching enrollments:', enrollError);
          return;
        }

        if (!enrollmentData || enrollmentData.length === 0) {
          console.log('[useClassSession] No students found');
          setStudents([]);
          return;
        }

        console.log('[useClassSession] Found students:', enrollmentData);

        // Get today's attendance records for this batch
        const today = new Date().toISOString().split('T')[0];
        const { data: attendanceData, error: attendError } = await supabase
          .from('batch_attendance')
          .select('student_id, status, check_in_time')
          .eq('batch_id', batchId)
          .eq('session_date', today);

        if (attendError) {
          console.error('[useClassSession] Error fetching attendance:', attendError);
        }

        console.log('[useClassSession] Attendance data:', attendanceData);

        // Create a map of attendance by user_id (not student_id!)
        const attendanceMap = new Map();
        if (attendanceData) {
          attendanceData.forEach((record: any) => {
            attendanceMap.set(record.student_id, {
              status: record.status,
              checkInTime: record.check_in_time
            });
          });
        }

        // Map students with their attendance status
        const mappedStudents = enrollmentData.map((enrollment: any) => {
          const student = enrollment.students;
          // Use user_id for attendance lookup (batch_attendance uses user_profiles.id)
          const attendance = attendanceMap.get(student.user_id);

          return {
            id: student.id, // students table ID
            userId: student.user_id, // auth.users ID (used for batch_attendance)
            name: student.name,
            initials: student.name
              .split(' ')
              .map((n: string) => n[0])
              .join('')
              .toUpperCase()
              .substring(0, 2),
            status: attendance?.status || 'absent',
            handRaised: false,
            avatar_url: student.avatar_url,
            checkInTime: attendance?.checkInTime || null
          };
        });

        setStudents(mappedStudents as Student[]);
        console.log('[useClassSession] Students loaded:', mappedStudents.length, mappedStudents);
      } catch (error) {
        console.error('[useClassSession] Error in fetchStudentsWithAttendance:', error);
      }
    };

    // ============================================
    // RECORD ATTENDANCE (FIXED)
    // ============================================
    const recordAttendance = async (studentUserId: string, studentTableId: string) => {
      if (!batchId || !user || !sessionStartTime) {
        console.error('[useClassSession] Missing required data for attendance', {
          batchId,
          user: !!user,
          sessionStartTime: !!sessionStartTime
        });
        return;
      }

      try {
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        
        // ⏰ TIME CALCULATION
        const timeDiffMinutes = (now.getTime() - sessionStartTime.getTime()) / (1000 * 60);
        
        // Determine status based on time difference
        const attendanceStatus = timeDiffMinutes > 20 ? 'late' : 'present';

        console.log(`[useClassSession] Recording attendance for user ${studentUserId}:`, {
          timeDiffMinutes: timeDiffMinutes.toFixed(1),
          status: attendanceStatus,
          sessionStartTime: sessionStartTime.toISOString(),
          now: now.toISOString()
        });

        // ============================================
        // 1. UPDATE/INSERT batch_attendance
        // ============================================
        const { data: existingBatchAttendance, error: checkError } = await supabase
          .from('batch_attendance')
          .select('id, status')
          .eq('batch_id', batchId)
          .eq('student_id', studentUserId) // Use user_id here!
          .eq('session_date', today)
          .maybeSingle();

        if (checkError && checkError.code !== 'PGRST116') {
          console.error('[useClassSession] Error checking batch attendance:', checkError);
        }

        if (existingBatchAttendance) {
          // Update only if currently absent
          if (existingBatchAttendance.status === 'absent') {
            const { error: updateError } = await supabase
              .from('batch_attendance')
              .update({
                status: attendanceStatus,
                check_in_time: now.toISOString(),
                marked_by: user.id,
                marked_at: now.toISOString(),
                notes: `Auto-marked via attendance (${timeDiffMinutes.toFixed(1)} minutes after class start)`
              })
              .eq('id', existingBatchAttendance.id);

            if (updateError) {
              console.error('[useClassSession] Error updating batch attendance:', updateError);
              throw updateError;
            }
            console.log('[useClassSession] ✓ Updated batch_attendance');
          } else {
            console.log('[useClassSession] Already marked:', existingBatchAttendance.status);
          }
        } else {
          // Insert new record
          const { error: insertError } = await supabase
            .from('batch_attendance')
            .insert({
              batch_id: batchId,
              student_id: studentUserId, // Use user_id here!
              session_date: today,
              status: attendanceStatus,
              check_in_time: now.toISOString(),
              marked_by: user.id,
              marked_at: now.toISOString(),
              notes: `Auto-marked via attendance (${timeDiffMinutes.toFixed(1)} minutes after class start)`
            });

          if (insertError) {
            console.error('[useClassSession] Error inserting batch attendance:', insertError);
            throw insertError;
          }
          console.log('[useClassSession] ✓ Inserted batch_attendance');
        }

        // ============================================
        // 2. UPDATE/INSERT student_attendance
        // ============================================
        const { data: existingStudentAttendance } = await supabase
          .from('student_attendance')
          .select('id')
          .eq('student_id', studentTableId) // Use students table ID here!
          .eq('date', today)
          .maybeSingle();

        if (existingStudentAttendance) {
          await supabase
            .from('student_attendance')
            .update({
              status: attendanceStatus,
              marked_by: user.id,
              notes: `Auto-marked via attendance (${timeDiffMinutes.toFixed(1)} minutes after class start)`
            })
            .eq('id', existingStudentAttendance.id);

          console.log('[useClassSession] ✓ Updated student_attendance');
        } else {
          await supabase
            .from('student_attendance')
            .insert({
              student_id: studentTableId, // Use students table ID here!
              date: today,
              status: attendanceStatus,
              marked_by: user.id,
              notes: `Auto-marked via attendance (${timeDiffMinutes.toFixed(1)} minutes after class start)`
            });

          console.log('[useClassSession] ✓ Inserted student_attendance');
        }

        console.log('[useClassSession] ✓✓ Attendance recorded successfully in both tables');

        // Update local state
        setStudents(prev => prev.map(s => 
          s.userId === studentUserId 
            ? { ...s, status: attendanceStatus, checkInTime: now.toISOString() } 
            : s
        ));

      } catch (error) {
        console.error('[useClassSession] Error recording attendance:', error);
        throw error;
      }
    };

    // ============================================
    // MARK ALL REMAINING AS ABSENT (called when class ends)
    // ============================================
    const markRemainingAsAbsent = async () => {
      if (!batchId || !user) return;

      try {
        const today = new Date().toISOString().split('T')[0];
        const unmarkedStudents = students.filter(s => s.status === 'absent');

        console.log(`[useClassSession] Marking ${unmarkedStudents.length} students as absent`);

        for (const student of unmarkedStudents) {
          // Insert in batch_attendance (use userId for user_profiles FK)
          await supabase
            .from('batch_attendance')
            .upsert({
              batch_id: batchId,
              student_id: student.userId, // Use user_id!
              session_date: today,
              status: 'absent',
              marked_by: user.id,
              marked_at: new Date().toISOString(),
              notes: 'Auto-marked absent at class end'
            }, {
              onConflict: 'batch_id,student_id,session_date'
            });

          // Insert in student_attendance (use id for students FK)
          await supabase
            .from('student_attendance')
            .upsert({
              student_id: student.id, // Use students table ID!
              date: today,
              status: 'absent',
              marked_by: user.id,
              notes: 'Auto-marked absent at class end'
            }, {
              onConflict: 'student_id,date'
            });
        }

        console.log('[useClassSession] ✓ Unmarked students marked as absent');
      } catch (error) {
        console.error('[useClassSession] Error marking absent:', error);
      }
    };

    // ============================================
    // INITIALIZE SESSION
    // ============================================
    useEffect(() => {
      if (!batchId) return;

      const initSession = async () => {
        await fetchSessionStartTime();
        await fetchStudentsWithAttendance();

        // Fetch Resources
        const { data: resourceData } = await supabase
          .from('session_resources')
          .select('*')
          .eq('batch_id', batchId);
          
        if (resourceData) {
          setResources(resourceData.map((r: any) => ({
            id: r.id,
            name: r.name,
            type: r.file_type,
            size: r.file_size,
            url: r.file_path
          })));
        }
      };

      initSession();

      // ============================================
      // REALTIME SUBSCRIPTION
      // ============================================
      channelRef.current = supabase.channel(`session-${batchId}`)
        .on('broadcast', { event: 'hand-raise' }, async ({ payload }) => {
          console.log('[useClassSession] Hand raise broadcast received:', payload);

          // Update hand raised status
          setStudents(prev => prev.map(s => 
            s.userId === payload.userId 
              ? { ...s, handRaised: payload.isRaised } 
              : s
          ));
        })
        .on('broadcast', { event: 'attendance-marked' }, ({ payload }) => {
          console.log('[useClassSession] Attendance marked broadcast:', payload);
          // Refresh attendance for all users
          fetchStudentsWithAttendance();
        })
        .on('postgres_changes', { 
          event: '*', 
          schema: 'public', 
          table: 'batch_attendance',
          filter: `batch_id=eq.${batchId}`
        }, (payload) => {
          console.log('[useClassSession] Batch attendance DB change:', payload);
          fetchStudentsWithAttendance();
        })
        .on('postgres_changes', { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'session_events' 
        }, (payload) => {
          setEvents(prev => [payload.new as SessionEvent, ...prev]);
        })
        .subscribe((status) => {
          setIsConnected(status === 'SUBSCRIBED');
          console.log('[useClassSession] Channel status:', status);
        });

      return () => {
        supabase.removeChannel(channelRef.current);
      };
    }, [batchId]);

    // ============================================
    // TOGGLE HAND RAISE (with attendance tracking)
    // ============================================
    const toggleHandRaise = async () => {
      if (!user) return;

      const currentStudent = students.find(s => s.userId === user.id);
      if (!currentStudent) {
        console.error('[useClassSession] Current user not found in students list');
        return;
      }

      const isRaised = !currentStudent.handRaised;
      
      console.log('[useClassSession] Toggling hand raise:', isRaised, 'for user:', user.id);

      // Broadcast hand raise event
      await channelRef.current.send({
        type: 'broadcast',
        event: 'hand-raise',
        payload: { userId: user.id, isRaised, studentName: currentStudent.name }
      });

      // Optimistic update
      setStudents(prev => prev.map(s => 
        s.userId === user.id ? { ...s, handRaised: isRaised } : s
      ));

      // Record attendance if raising hand for first time AND currently absent
      if (isRaised && currentStudent.status === 'absent') {
        console.log('[useClassSession] Recording attendance for first hand raise');
        await recordAttendance(currentStudent.userId, currentStudent.id);
        
        // Broadcast attendance change
        await channelRef.current.send({
          type: 'broadcast',
          event: 'attendance-marked',
          payload: { userId: user.id }
        });
      }
    };

    // ============================================
    // UPLOAD RESOURCE
    // ============================================
    const uploadResource = async (file: File) => {
      const fileName = `${batchId}/${Date.now()}_${file.name}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('class-resources')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: dbData, error: dbError } = await supabase
        .from('session_resources')
        .insert({
          batch_id: batchId,
          name: file.name,
          file_path: uploadData.path,
          file_type: file.type.split('/')[1].toUpperCase(),
          file_size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
          uploaded_by: user?.id
        })
        .select()
        .single();

      if (dbError) throw dbError;

      setResources(prev => [...prev, {
          id: dbData.id,
          name: dbData.name,
          type: dbData.file_type,
          size: dbData.file_size,
          url: dbData.file_path
      }]);
    };

    // ============================================
    // CREATE HOMEWORK
    // ============================================
    const createHomework = async (title: string, description: string, dueDate: string) => {
      const { error } = await supabase
        .from('class_homework')
        .insert({
          batch_id: batchId,
          title,
          description,
          due_date: dueDate,
          created_by: user?.id
        });
      if (error) throw error;
    };

    return {
      students,
      resources,
      events,
      isConnected,
      sessionStartTime,
      sessionId,
      toggleHandRaise,
      uploadResource,
      createHomework,
      markRemainingAsAbsent,
      refreshAttendance: fetchStudentsWithAttendance
    };
  }