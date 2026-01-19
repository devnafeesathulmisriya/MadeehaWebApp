
import { useState } from 'react';
import { Plus, Users, Clock, Headphones, Trash2, Edit, MoreVertical, BookOpen, UserPlus } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Link } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { motion, Variants } from 'framer-motion';
import { useBatchList } from '../../hooks/useBatchList';
import { BatchFormDialog } from './components/BatchFormDialog';
import { BatchViewDialog } from './components/BatchViewDialog';
import { ManageStudentsDialog } from './components/ManageStudentsDialog';
import { LiveClassButton } from './components/LiveClassButton';
import { BatchFormData } from '../../types/batchList.types';
import { useAuth } from '../../contexts/AuthContext';

export function BatchesList() {
  const { batches, stats, loading, error, createBatch, updateBatch, deleteBatch, getBatch, refetch } = useBatchList();
  const { profile } = useAuth();

  // Dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isManageStudentsOpen, setIsManageStudentsOpen] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [editingBatch, setEditingBatch] = useState<BatchFormData | null>(null);

  // Delete confirmation
  const [deletingBatchId, setDeletingBatchId] = useState<string | null>(null);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
  };

  const statVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut' as const,
      },
    },
  };

  // ============================================
  // HANDLERS
  // ============================================

  const handleCreateBatch = async (data: BatchFormData) => {
    await createBatch(data);
    setIsCreateDialogOpen(false);
  };

  const handleEditBatch = async (data: BatchFormData) => {
    if (!selectedBatchId) return;
    await updateBatch(selectedBatchId, data);
    setIsEditDialogOpen(false);
    setSelectedBatchId(null);
    setEditingBatch(null);
  };

  const handleOpenEdit = async (batchId: string) => {
    const batch = await getBatch(batchId);
    if (batch) {
      setSelectedBatchId(batchId);
      setEditingBatch({
        name: batch.name,
        course_id: batch.course_id,
        teacher_id: batch.teacher_id,
        schedule_days: batch.schedule_days,
        start_time: batch.start_time,
        end_time: batch.end_time,
        start_date: batch.start_date,
        end_date: batch.end_date,
        capacity: batch.capacity,
        status: batch.status,
      });
      setIsEditDialogOpen(true);
    }
  };

  const handleViewBatch = (batchId: string) => {
    setSelectedBatchId(batchId);
    setIsViewDialogOpen(true);
  };

  const handleManageStudents = (batchId: string) => {
    setSelectedBatchId(batchId);
    setIsManageStudentsOpen(true);
  };

  const handleDeleteBatch = async (batchId: string) => {
    if (!confirm('Are you sure you want to delete this batch? This action cannot be undone.')) {
      return;
    }

    setDeletingBatchId(batchId);
    try {
      await deleteBatch(batchId);
    } catch (error) {
      console.error('Failed to delete batch:', error);
    } finally {
      setDeletingBatchId(null);
    }
  };

  // ============================================
  // RENDER
  // ============================================

  if (error) {
    return (
      <div className="p-6 min-h-screen bg-transparent">
        <div className="max-w-2xl mx-auto mt-12">
          <Card className="p-6 bg-red-50 border border-red-200">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Batches</h3>
            <p className="text-red-600">{error}</p>
            <Button onClick={refetch} className="mt-4">
              Try Again
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[var(--color-pure-white)] min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Batches Management</h1>
          <p className="text-[#666666]">
            {profile?.role === 'student'
              ? 'Your enrolled batches'
              : profile?.role === 'teacher'
                ? 'Your assigned batches'
                : 'Organize and manage student batches'
            }
          </p>
        </div>

        {/* Create Button - Admin Only */}
        {profile?.role === 'admin' && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Batch
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Stats - Hide for students */}
      {profile?.role !== 'student' && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Total Batches', value: stats.totalBatches },
            { label: 'Active Batches', value: stats.activeBatches },
            { label: 'Total Students', value: stats.totalStudents },
            { label: 'Avg Attendance', value: `${stats.avgAttendance}%` },
          ].map((stat, index) => (
            <motion.div key={index} variants={statVariants} whileHover={{ y: -5 }}>
              <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <p className="text-sm text-[#666666] font-medium relative z-10">{stat.label}</p>
                <motion.p
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1, type: 'spring', stiffness: 200 }}
                  className="text-3xl font-bold text-[#333333] mt-2 relative z-10"
                >
                  {stat.value}
                </motion.p>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' as const }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00843D]"></div>
        </div>
      )}

      {/* Empty State */}
      {!loading && batches.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <Card className="p-12 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl max-w-md mx-auto">
            <Users className="w-16 h-16 text-[#00843D] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#333333] mb-2">
              {profile?.role === 'student'
                ? 'No Batches Enrolled'
                : profile?.role === 'teacher'
                  ? 'No Batches Assigned'
                  : 'No Batches Yet'
              }
            </h3>
            <p className="text-[#666666] mb-6">
              {profile?.role === 'student'
                ? 'You are not enrolled in any batches yet. Contact your administrator.'
                : profile?.role === 'teacher'
                  ? 'You have not been assigned to any batches yet.'
                  : 'Create your first batch to get started'
              }
            </p>
            {profile?.role === 'admin' && (
              <Button
                onClick={() => setIsCreateDialogOpen(true)}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Batch
              </Button>
            )}
          </Card>
        </motion.div>
      )}

      {/* Batches List */}
      {!loading && batches.length > 0 && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
          {batches.map((batch, index) => (
            <motion.div
              key={batch.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start gap-6 relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                  >
                    <Users className="w-8 h-8 text-white" />
                  </motion.div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <motion.h3
                          whileHover={{ x: 5 }}
                          className="text-xl font-semibold text-[#333333] hover:text-[#00843D] transition-colors mb-1 cursor-pointer"
                          onClick={() => handleViewBatch(batch.id)}
                        >
                          {batch.name}
                        </motion.h3>
                        <p className="text-[#666666] mb-3 font-medium">{batch.course}</p>

                        {batch.latestLesson && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-2 text-sm bg-gradient-to-r from-purple-50 to-purple-100/50 px-3 py-2 rounded-lg border border-purple-200/50 max-w-fit mb-2"
                          >
                            <Headphones className="w-4 h-4 text-[#7E0B0B]" />
                            <div className="flex items-center gap-2">
                              <span className="text-[#004F24]">Latest Lesson:</span>
                              <span className="text-[#333333]">{batch.latestLesson.title}</span>
                              <span className="text-[#666666]">•</span>
                              <span className="text-[#666666] text-xs">{batch.latestLesson.date}</span>
                            </div>
                          </motion.div>
                        )}

                        <div className="flex items-center gap-4 text-sm text-[#666666]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-[#C2922E]" />
                            {batch.schedule}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-[#C2922E]" />
                            {batch.students}/{batch.capacity} students
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={`${batch.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : batch.status === 'upcoming'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-700'
                            } shadow-md`}
                        >
                          {batch.status}
                        </Badge>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="hover:bg-white/50 rounded-xl"
                                disabled={deletingBatchId === batch.id}
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="bg-white/90 backdrop-blur-xl border-white/20 shadow-2xl rounded-xl"
                          >
                            <DropdownMenuItem
                              onClick={() => handleViewBatch(batch.id)}
                              className="hover:bg-white/50 rounded-lg cursor-pointer"
                            >
                              View Details
                            </DropdownMenuItem>

                            {/* Admin/Teacher Only Options */}
                            {(profile?.role === 'admin' || profile?.role === 'teacher') && (
                              <>
                                <DropdownMenuItem
                                  onClick={() => handleOpenEdit(batch.id)}
                                  className="hover:bg-white/50 rounded-lg cursor-pointer"
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Batch
                                </DropdownMenuItem>

                                {profile?.role === 'admin' && (
                                  <DropdownMenuItem
                                    onClick={() => handleManageStudents(batch.id)}
                                    className="hover:bg-white/50 rounded-lg cursor-pointer"
                                  >
                                    <UserPlus className="w-4 h-4 mr-2" />
                                    Manage Students
                                  </DropdownMenuItem>
                                )}
                              </>
                            )}

                            <DropdownMenuItem className="hover:bg-white/50 rounded-lg cursor-pointer">
                              View Lessons Archive
                            </DropdownMenuItem>

                            <DropdownMenuItem className="hover:bg-white/50 rounded-lg cursor-pointer">
                              View Timetable
                            </DropdownMenuItem>

                            {/* Admin Only - Delete */}
                            {profile?.role === 'admin' && (
                              <DropdownMenuItem
                                onClick={() => handleDeleteBatch(batch.id)}
                                className="text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                                disabled={deletingBatchId === batch.id}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                {deletingBatchId === batch.id ? 'Deleting...' : 'Delete Batch'}
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <p className="text-xs text-[#666666] mb-1 font-medium">Teacher</p>
                        <p className="text-sm text-[#333333] font-semibold">{batch.teacher}</p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <p className="text-xs text-[#666666] mb-1 font-medium">Next Class</p>
                        <p className="text-sm text-[#333333] font-semibold">{batch.nextClass}</p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <p className="text-xs text-[#666666] mb-1 font-medium">Attendance Rate</p>
                        <p
                          className={`text-sm font-bold ${batch.attendance >= 90
                            ? 'text-green-600'
                            : batch.attendance >= 75
                              ? 'text-yellow-600'
                              : 'text-red-600'
                            }`}
                        >
                          {batch.attendance}%
                        </p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <p className="text-xs text-[#666666] mb-1 font-medium">Course Progress</p>
                        <p className="text-sm text-[#333333] font-bold">{batch.progress}%</p>
                      </div>
                    </div>

                    {batch.status === 'active' && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-2"
                      >
                        <div className="w-full h-2.5 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden shadow-inner">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${batch.progress}%` }}
                            transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' as const }}
                            className="h-full bg-gradient-to-r from-[#00843D] to-[#00662F] rounded-full shadow-lg"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 flex-shrink-0">
                    {batch.status === 'active' && (
                      <>
                        {/* Live Class Button with Role-based Logic */}
                        <LiveClassButton
                          batchId={batch.id}
                          role={profile?.role || 'student'}
                          isActive={batch.status === 'active'}
                        />

                        {/* Lessons button - Teacher/Admin only */}
                        {(
                          <Link to={`/dashboard/batch/${batch.id}/lessons`}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="outline"
                                className="border-[#C2922E]/30 bg-white/40 backdrop-blur-md text-[#C2922E] hover:bg-[#C2922E]/10 hover:border-[#C2922E]/50 w-full shadow-lg transition-all"
                              >
                                <Headphones className="w-4 h-4 mr-2" />
                                Lessons
                              </Button>
                            </motion.div>
                          </Link>
                        )}
                      </>
                    )}

                    <Link to={`/dashboard/batch/${batch.id}`}>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          className="border-white/30 bg-white/40 backdrop-blur-md text-[#004F24] hover:bg-gradient-to-r hover:from-[#004F24] hover:to-[#002f15] hover:text-white hover:border-transparent w-full shadow-lg transition-all"
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </motion.div>
                    </Link>
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' as const }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Dialogs */}
      <BatchFormDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onSubmit={handleCreateBatch}
      />

      <BatchFormDialog
        isOpen={isEditDialogOpen}
        onClose={() => {
          setIsEditDialogOpen(false);
          setSelectedBatchId(null);
          setEditingBatch(null);
        }}
        onSubmit={handleEditBatch}
        batchId={selectedBatchId || undefined}
        initialData={editingBatch || undefined}
      />

      <BatchViewDialog
        isOpen={isViewDialogOpen}
        onClose={() => {
          setIsViewDialogOpen(false);
          setSelectedBatchId(null);
        }}
        batchId={selectedBatchId || ''}
        onEdit={handleOpenEdit}
        getBatch={getBatch}
      />

      {selectedBatchId && (
        <ManageStudentsDialog
          batchId={selectedBatchId}
          isOpen={isManageStudentsOpen}
          onClose={() => {
            setIsManageStudentsOpen(false);
            setSelectedBatchId(null);
            refetch();
          }}
        />
      )}
    </div>
  );
}
