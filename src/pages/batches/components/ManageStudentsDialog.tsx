// components/ManageStudentsDialog.tsx
import { useState, useMemo } from 'react';
import { X, Users, Search, CheckCircle2, UserPlus, AlertCircle, Loader2, Mail, Calendar, Trophy, AlertTriangle } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useManageStudents, StudentForEnrollment, EnrolledStudent } from '../../../hooks/useManageStudents';

// ============================================
// TYPES
// ============================================

interface ManageStudentsDialogProps {
  batchId: string;
  isOpen: boolean;
  onClose: () => void;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

// ============================================
// STUDENT CARD COMPONENT
// ============================================

function StudentCard({ 
  student, 
  isSelected, 
  onToggle,
  disabled = false
}: { 
  student: StudentForEnrollment; 
  isSelected: boolean; 
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.div
      whileHover={!disabled ? { y: -2 } : {}}
      className={`p-4 rounded-xl border-2 transition-all ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${
        isSelected
          ? 'border-[#870A5A] bg-purple-50/50'
          : 'border-white/20 bg-white/30 hover:border-purple-200'
      }`}
      onClick={() => !disabled && onToggle()}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <div
          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
            isSelected
              ? 'bg-[#870A5A] border-[#870A5A]'
              : 'border-gray-300 bg-white'
          }`}
        >
          {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
        </div>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] flex items-center justify-center text-white font-semibold flex-shrink-0">
          {getInitials(student.name)}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-[#333333] text-sm truncate">
            {student.name}
          </h4>
          <div className="flex items-center gap-2 text-xs text-[#666666]">
            <Mail className="w-3 h-3" />
            <span className="truncate">{student.email}</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex-shrink-0">
          <span className="px-2 py-1 text-xs font-medium rounded-lg bg-green-100 text-green-700">
            {student.status}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// ENROLLED STUDENT CARD COMPONENT
// ============================================

function EnrolledStudentCard({ 
  enrollment, 
  onUnenroll 
}: { 
  enrollment: EnrolledStudent;
  onUnenroll: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/20"
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
          {getInitials(enrollment.student.name)}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-[#333333] text-sm truncate">
            {enrollment.student.name}
          </h4>
          <div className="flex items-center gap-2 text-xs text-[#666666]">
            <Trophy className="w-3 h-3" />
            <span>{Math.round(enrollment.completion_percentage)}% complete</span>
          </div>
        </div>

        {/* Remove Button */}
        <button
          onClick={onUnenroll}
          className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
          title="Unenroll student"
        >
          <X className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
        </button>
      </div>
    </motion.div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================

export function ManageStudentsDialog({ batchId, isOpen, onClose }: ManageStudentsDialogProps) {
  const {
    batch,
    availableStudents,
    enrolledStudents,
    loading,
    error,
    stats,
    enrollStudents,
    unenrollStudent,
    refetch
  } = useManageStudents(batchId);

  // Local state
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [enrolling, setEnrolling] = useState(false);
  const [unenrollingId, setUnenrollingId] = useState<string | null>(null);

  // Filtered students
  const filteredStudents = useMemo(() => {
    return availableStudents.filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [availableStudents, searchQuery, statusFilter]);

  // ============================================
  // HANDLERS
  // ============================================

  const toggleStudentSelection = (studentId: string) => {
    const newSelection = new Set(selectedStudentIds);
    if (newSelection.has(studentId)) {
      newSelection.delete(studentId);
    } else {
      if (newSelection.size < stats.remainingCapacity) {
        newSelection.add(studentId);
      }
    }
    setSelectedStudentIds(newSelection);
  };

  const toggleSelectAll = () => {
    if (selectedStudentIds.size === filteredStudents.length) {
      setSelectedStudentIds(new Set());
    } else {
      const selectableCount = Math.min(filteredStudents.length, stats.remainingCapacity);
      const newSelection = new Set(
        filteredStudents.slice(0, selectableCount).map(s => s.id)
      );
      setSelectedStudentIds(newSelection);
    }
  };

  const handleEnrollSelected = async () => {
    if (selectedStudentIds.size === 0) return;

    try {
      setEnrolling(true);
      await enrollStudents(Array.from(selectedStudentIds));
      setSelectedStudentIds(new Set());
      // Show success message (you can add a toast notification here)
    } catch (err: any) {
      alert(err.message || 'Failed to enroll students');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUnenroll = async (enrollmentId: string) => {
    if (!confirm('Are you sure you want to unenroll this student from the batch?')) {
      return;
    }

    try {
      setUnenrollingId(enrollmentId);
      await unenrollStudent(enrollmentId);
    } catch (err: any) {
      alert(err.message || 'Failed to unenroll student');
    } finally {
      setUnenrollingId(null);
    }
  };

  const handleClose = () => {
    setSelectedStudentIds(new Set());
    setSearchQuery('');
    setStatusFilter('all');
    onClose();
  };

  // ============================================
  // RENDER
  // ============================================

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#870A5A] to-[#441154] text-white p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Manage Students</h2>
                  <p className="text-white/80">{batch?.name}</p>
                  <p className="text-sm text-white/60 mt-1">
                    Course: {batch?.course.title}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="text-white hover:bg-white/20 rounded-xl flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Capacity Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-white/90">
                    Capacity: {stats.currentEnrollments}/{batch?.capacity}
                  </span>
                  <span className="text-white/90">
                    {stats.remainingCapacity} spots remaining
                  </span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.capacityPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full rounded-full ${
                      stats.capacityPercentage >= 90
                        ? 'bg-red-400'
                        : stats.capacityPercentage >= 75
                        ? 'bg-yellow-400'
                        : 'bg-green-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex-1 flex items-center justify-center py-12">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 animate-spin text-[#870A5A] mx-auto mb-4" />
                  <p className="text-[#666666]">Loading students...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="flex-1 flex items-center justify-center py-12">
                <div className="text-center max-w-md">
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#333333] mb-2">Error Loading Students</h3>
                  <p className="text-[#666666] mb-4">{error}</p>
                  <Button onClick={refetch} className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f]">
                    Try Again
                  </Button>
                </div>
              </div>
            )}

            {/* Main Content */}
            {!loading && !error && batch && (
              <div className="flex-1 overflow-hidden flex">
                {/* Left: Available Students */}
                <div className="flex-1 flex flex-col border-r border-gray-200">
                  {/* Search & Filters */}
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex gap-3 mb-3">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search students..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#870A5A] focus:border-transparent"
                        />
                      </div>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#870A5A] focus:border-transparent"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0}
                          onChange={toggleSelectAll}
                          disabled={stats.remainingCapacity === 0 || filteredStudents.length === 0}
                          className="w-4 h-4 rounded border-gray-300 text-[#870A5A] focus:ring-[#870A5A]"
                        />
                        <span className="text-sm text-[#666666]">
                          Select All ({filteredStudents.length})
                        </span>
                      </div>
                      <span className="text-sm text-[#666666]">
                        {selectedStudentIds.size} selected
                      </span>
                    </div>
                  </div>

                  {/* Students List */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-br from-purple-50/30 via-pink-50/30 to-teal-50/30">
                    {filteredStudents.length === 0 ? (
                      <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-[#666666]">
                          {searchQuery ? 'No students found matching your search' : 'No available students to enroll'}
                        </p>
                      </div>
                    ) : (
                      filteredStudents.map((student) => (
                        <StudentCard
                          key={student.id}
                          student={student}
                          isSelected={selectedStudentIds.has(student.id)}
                          onToggle={() => toggleStudentSelection(student.id)}
                          disabled={stats.remainingCapacity === 0 && !selectedStudentIds.has(student.id)}
                        />
                      ))
                    )}
                  </div>
                </div>

                {/* Right: Enrolled Students */}
                <div className="w-96 flex flex-col bg-gray-50">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-5 h-5 text-[#870A5A]" />
                      <h3 className="font-semibold text-[#333333]">Currently Enrolled</h3>
                    </div>
                    <p className="text-sm text-[#666666]">
                      {enrolledStudents.length} student{enrolledStudents.length !== 1 ? 's' : ''} enrolled
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    <AnimatePresence>
                      {enrolledStudents.length === 0 ? (
                        <div className="text-center py-12">
                          <UserPlus className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-sm text-[#666666]">No students enrolled yet</p>
                        </div>
                      ) : (
                        enrolledStudents.map((enrollment) => (
                          <EnrolledStudentCard
                            key={enrollment.id}
                            enrollment={enrollment}
                            onUnenroll={() => handleUnenroll(enrollment.id)}
                          />
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            {!loading && !error && (
              <div className="border-t border-gray-200 p-4 bg-gray-50">
                {stats.remainingCapacity === 0 && (
                  <div className="mb-3 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2 text-sm text-amber-800">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>Batch is at full capacity. Unenroll students to make room for new enrollments.</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={handleClose}
                    variant="outline"
                    className="flex-1 border-gray-300"
                    disabled={enrolling}
                  >
                    Close
                  </Button>
                  <Button
                    onClick={handleEnrollSelected}
                    disabled={selectedStudentIds.size === 0 || enrolling || stats.remainingCapacity === 0}
                    className="flex-1 bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white"
                  >
                    {enrolling ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Enrolling...
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Enroll Selected ({selectedStudentIds.size})
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}