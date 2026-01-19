import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import {
  AnalyticsData,
  EnrollmentDataPoint,
  CourseCompletionDataPoint,
  AttendanceDistribution,
  RevenueDataPoint,
  AnalyticsMetrics,
  TopPerformingCourse,
  BestAttendanceBatch,
  QuarterlyGrowth,
} from '../types/analytics';

export function useAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all data in parallel
      const [
        metricsData,
        enrollmentData,
        courseCompletionData,
        attendanceData,
        revenueData,
        topCourse,
        topBatch,
        growthData,
      ] = await Promise.all([
        fetchMetrics(),
        fetchEnrollmentTrend(),
        fetchCourseCompletion(),
        fetchAttendanceDistribution(),
        fetchRevenueTrend(),
        fetchTopPerformingCourse(),
        fetchBestAttendanceBatch(),
        fetchQuarterlyGrowth(),
      ]);

      setData({
        metrics: metricsData,
        enrollmentTrend: enrollmentData,
        courseCompletion: courseCompletionData,
        attendanceDistribution: attendanceData,
        revenueTrend: revenueData,
        topPerformingCourse: topCourse,
        bestAttendanceBatch: topBatch,
        quarterlyGrowth: growthData,
      });
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch analytics data');
    } finally {
      setLoading(false);
    }
  };

  // Fetch key metrics
  const fetchMetrics = async (): Promise<AnalyticsMetrics> => {
    // Total Revenue (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const { data: payments } = await supabase
      .from('payments')
      .select('amount, payment_date')
      .gte('payment_date', sixMonthsAgo.toISOString().split('T')[0])
      .eq('status', 'completed');

    const totalRevenue = payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0;

    // Revenue growth (compare last 3 months vs previous 3 months)
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    const recentRevenue = payments
      ?.filter(p => new Date(p.payment_date) >= threeMonthsAgo)
      .reduce((sum, p) => sum + Number(p.amount), 0) || 0;

    const olderRevenue = payments
      ?.filter(p => new Date(p.payment_date) < threeMonthsAgo)
      .reduce((sum, p) => sum + Number(p.amount), 0) || 0;

    const revenueGrowth = olderRevenue > 0 ? ((recentRevenue - olderRevenue) / olderRevenue) * 100 : 0;

    // Active Students
    const { count: activeStudents } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');

    // Student growth (last month vs previous month)
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

    const { count: lastMonthStudents } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('enrollment_date', lastMonth.toISOString().split('T')[0])
      .eq('status', 'active');

    const { count: previousMonthStudents } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('enrollment_date', twoMonthsAgo.toISOString().split('T')[0])
      .lt('enrollment_date', lastMonth.toISOString().split('T')[0])
      .eq('status', 'active');

    const studentGrowth = previousMonthStudents && previousMonthStudents > 0
      ? (((lastMonthStudents || 0) - previousMonthStudents) / previousMonthStudents) * 100
      : 0;

    // Course Completion Rate
    const { data: enrollments } = await supabase
      .from('course_enrollments')
      .select('progress_percentage');

    const avgCourseCompletion = enrollments && enrollments.length > 0
      ? enrollments.reduce((sum, e) => sum + (e.progress_percentage || 0), 0) / enrollments.length
      : 0;

    // Attendance Rate
    const { data: attendance } = await supabase
      .from('batch_attendance')
      .select('status')
      .gte('session_date', sixMonthsAgo.toISOString().split('T')[0]);

    const totalAttendance = attendance?.length || 0;
    const presentCount = attendance?.filter(a => a.status === 'present').length || 0;
    const avgAttendance = totalAttendance > 0 ? (presentCount / totalAttendance) * 100 : 0;

    return {
      totalRevenue,
      revenueGrowth,
      activeStudents: activeStudents || 0,
      studentGrowth,
      avgCourseCompletion,
      completionIncrease: 3.2, // Placeholder - calculate from historical data
      avgAttendance,
      attendanceIncrease: 2.1, // Placeholder - calculate from historical data
    };
  };

  // Fetch enrollment trend (last 6 months)
  const fetchEnrollmentTrend = async (): Promise<EnrollmentDataPoint[]> => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push({
        date,
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        year: date.getFullYear(),
        monthNum: date.getMonth(),
      });
    }

    const trendData: EnrollmentDataPoint[] = [];

    for (const m of months) {
      const startDate = new Date(m.year, m.monthNum, 1);
      const endDate = new Date(m.year, m.monthNum + 1, 0);

      const { count } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })
        .gte('enrollment_date', startDate.toISOString().split('T')[0])
        .lte('enrollment_date', endDate.toISOString().split('T')[0]);

      trendData.push({
        month: m.month,
        students: count || 0,
        date: m.date,
      });
    }

    return trendData;
  };

  // Fetch course completion rates
  const fetchCourseCompletion = async (): Promise<CourseCompletionDataPoint[]> => {
    const { data: courses } = await supabase
      .from('courses')
      .select('id, title')
      .eq('status', 'active')
      .limit(5);

    if (!courses) return [];

    const completionData: CourseCompletionDataPoint[] = [];

    for (const course of courses) {
      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('progress_percentage')
        .eq('course_id', course.id);

      const totalStudents = enrollments?.length || 0;
      const completedStudents = enrollments?.filter(e => (e.progress_percentage || 0) >= 100).length || 0;
      const avgCompletion = totalStudents > 0
        ? enrollments.reduce((sum, e) => sum + (e.progress_percentage || 0), 0) / totalStudents
        : 0;

      completionData.push({
        course: course.title.length > 20 ? course.title.substring(0, 20) + '...' : course.title,
        completion: Math.round(avgCompletion),
        course_id: course.id,
        total_students: totalStudents,
        completed_students: completedStudents,
      });
    }

    return completionData;
  };

  // Fetch attendance distribution
  const fetchAttendanceDistribution = async (): Promise<AttendanceDistribution[]> => {
    const { data: students } = await supabase
      .from('students')
      .select('id')
      .eq('status', 'active');

    if (!students || students.length === 0) return [];

    const attendanceRates: { [key: string]: number } = {
      excellent: 0,
      good: 0,
      fair: 0,
      poor: 0,
    };

    for (const student of students) {
      const { data: attendance } = await supabase
        .from('batch_attendance')
        .select('status')
        .eq('student_id', student.id);

      if (!attendance || attendance.length === 0) continue;

      const presentCount = attendance.filter(a => a.status === 'present').length;
      const rate = (presentCount / attendance.length) * 100;

      if (rate >= 90) attendanceRates.excellent++;
      else if (rate >= 75) attendanceRates.good++;
      else if (rate >= 60) attendanceRates.fair++;
      else attendanceRates.poor++;
    }

    const total = Object.values(attendanceRates).reduce((sum, v) => sum + v, 0);

    return [
      {
        name: 'Excellent (90-100%)',
        value: attendanceRates.excellent,
        color: '#00843D',
        percentage: total > 0 ? (attendanceRates.excellent / total) * 100 : 0,
      },
      {
        name: 'Good (75-89%)',
        value: attendanceRates.good,
        color: '#204B62',
        percentage: total > 0 ? (attendanceRates.good / total) * 100 : 0,
      },
      {
        name: 'Fair (60-74%)',
        value: attendanceRates.fair,
        color: '#C2922E',
        percentage: total > 0 ? (attendanceRates.fair / total) * 100 : 0,
      },
      {
        name: 'Poor (<60%)',
        value: attendanceRates.poor,
        color: '#7E0B0B',
        percentage: total > 0 ? (attendanceRates.poor / total) * 100 : 0,
      },
    ];
  };

  // Fetch revenue trend (last 6 months)
  const fetchRevenueTrend = async (): Promise<RevenueDataPoint[]> => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push({
        date,
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        year: date.getFullYear(),
        monthNum: date.getMonth(),
      });
    }

    const revenueData: RevenueDataPoint[] = [];

    for (const m of months) {
      const startDate = new Date(m.year, m.monthNum, 1);
      const endDate = new Date(m.year, m.monthNum + 1, 0);

      const { data: payments } = await supabase
        .from('payments')
        .select('amount')
        .gte('payment_date', startDate.toISOString().split('T')[0])
        .lte('payment_date', endDate.toISOString().split('T')[0])
        .eq('status', 'completed');

      const revenue = payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0;

      revenueData.push({
        month: m.month,
        revenue: Math.round(revenue),
        date: m.date,
      });
    }

    return revenueData;
  };

  // Fetch top performing course
  const fetchTopPerformingCourse = async (): Promise<TopPerformingCourse | null> => {
    const { data: courses } = await supabase
      .from('courses')
      .select('id, title, enrolled_students')
      .eq('status', 'active');

    if (!courses || courses.length === 0) return null;

    let topCourse: TopPerformingCourse | null = null;
    let highestRate = 0;

    for (const course of courses) {
      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('progress_percentage')
        .eq('course_id', course.id);

      if (!enrollments || enrollments.length === 0) continue;

      const avgCompletion = enrollments.reduce((sum, e) => sum + (e.progress_percentage || 0), 0) / enrollments.length;

      if (avgCompletion > highestRate) {
        highestRate = avgCompletion;
        topCourse = {
          id: course.id,
          title: course.title,
          completion_rate: Math.round(avgCompletion),
          total_students: enrollments.length,
          enrolled_students: course.enrolled_students,
        };
      }
    }

    return topCourse;
  };

  // Fetch best attendance batch
  const fetchBestAttendanceBatch = async (): Promise<BestAttendanceBatch | null> => {
    const { data: batches } = await supabase
      .from('batches')
      .select('id, name')
      .eq('status', 'active');

    if (!batches || batches.length === 0) return null;

    let bestBatch: BestAttendanceBatch | null = null;
    let highestRate = 0;

    for (const batch of batches) {
      const { data: attendance } = await supabase
        .from('batch_attendance')
        .select('status')
        .eq('batch_id', batch.id);

      if (!attendance || attendance.length === 0) continue;

      const presentCount = attendance.filter(a => a.status === 'present').length;
      const rate = (presentCount / attendance.length) * 100;

      const { data: enrollments, count } = await supabase
        .from('batch_enrollments')
        .select('*', { count: 'exact', head: true })
        .eq('batch_id', batch.id)
        .eq('status', 'active');

      if (rate > highestRate) {
        highestRate = rate;
        bestBatch = {
          id: batch.id,
          name: batch.name,
          attendance_rate: Math.round(rate),
          total_students: count || 0,
        };
      }
    }

    return bestBatch;
  };

  // Fetch quarterly growth
  const fetchQuarterlyGrowth = async (): Promise<QuarterlyGrowth> => {
    const now = new Date();
    const currentQuarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
    const previousQuarterStart = new Date(currentQuarterStart);
    previousQuarterStart.setMonth(previousQuarterStart.getMonth() - 3);

    const { count: currentQuarterCount } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('enrollment_date', currentQuarterStart.toISOString().split('T')[0])
      .eq('status', 'active');

    const { count: previousQuarterCount } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('enrollment_date', previousQuarterStart.toISOString().split('T')[0])
      .lt('enrollment_date', currentQuarterStart.toISOString().split('T')[0])
      .eq('status', 'active');

    const newStudents = currentQuarterCount || 0;
    const previousStudents = previousQuarterCount || 0;
    const growthPercentage = previousStudents > 0
      ? ((newStudents - previousStudents) / previousStudents) * 100
      : 0;

    return {
      new_students: newStudents,
      growth_percentage: Math.round(growthPercentage),
      previous_quarter_students: previousStudents,
      current_quarter_students: newStudents,
    };
  };

  return {
    data,
    loading,
    error,
    refetch: fetchAnalyticsData,
  };
}