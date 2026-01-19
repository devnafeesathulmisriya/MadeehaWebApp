import { useState, useEffect } from 'react';
import { Plus, Search, Filter, FileText, Clock, Users, ChevronDown, Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { motion, Variants } from 'framer-motion';
import { useAssessment } from '../../hooks/useAssessment';
import { AssessmentStats } from '../../types/assessment';
import { QuizFormDialog } from './components/QuizFormDialog';
import { ExamFormDialog, AssignmentFormDialog, RecitationFormDialog, HomeworkFormDialog } from './components/AssignmentFormDialog';
import { ViewAssessmentDialog } from './components/ViewAssessmentDialog';
import { ViewSubmissionsDialog } from './components/ViewSubmissionsDialog';
import { toast } from 'sonner';

export function Assessments() {
  const { fetchAssessments, loading, deleteAssessment, updateAssessmentStatus } = useAssessment();
  const [assessments, setAssessments] = useState<AssessmentStats[]>([]);
  const [filteredAssessments, setFilteredAssessments] = useState<AssessmentStats[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Dialog states
  const [quizDialogOpen, setQuizDialogOpen] = useState(false);
  const [examDialogOpen, setExamDialogOpen] = useState(false);
  const [assignmentDialogOpen, setAssignmentDialogOpen] = useState(false);
  const [recitationDialogOpen, setRecitationDialogOpen] = useState(false);
  const [homeworkDialogOpen, setHomeworkDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [submissionsDialogOpen, setSubmissionsDialogOpen] = useState(false);
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  // Load assessments
  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      const data = await fetchAssessments();
      setAssessments(data);
      setFilteredAssessments(data);
    } catch (error) {
      toast.error('Failed to load assessments');
    }
  };

  // Filter assessments by tab
  useEffect(() => {
    let filtered = assessments;

    if (activeTab === 'active') {
      filtered = assessments.filter(a => a.status === 'published');
    } else if (activeTab === 'completed') {
      filtered = assessments.filter(a => a.status === 'closed');
    }

    if (searchQuery) {
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.course_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.batch_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredAssessments(filtered);
  }, [assessments, activeTab, searchQuery]);

  const handleCreate = (type: string) => {
    setEditMode(false);
    setEditData(null);
    setSelectedAssessmentId(null);

    switch (type) {
      case 'quiz':
        setQuizDialogOpen(true);
        break;
      case 'exam':
        setExamDialogOpen(true);
        break;
      case 'assignment':
        setAssignmentDialogOpen(true);
        break;
      case 'recitation':
        setRecitationDialogOpen(true);
        break;
      case 'homework':
        setHomeworkDialogOpen(true);
        break;
    }
  };

  const handleEdit = async (assessment: AssessmentStats) => {
    setEditMode(true);
    setSelectedAssessmentId(assessment.id);
    setEditData(assessment);

    switch (assessment.type) {
      case 'quiz':
        setQuizDialogOpen(true);
        break;
      case 'exam':
        setExamDialogOpen(true);
        break;
      case 'assignment':
        setAssignmentDialogOpen(true);
        break;
      case 'recitation':
        setRecitationDialogOpen(true);
        break;
      case 'homework':
        setHomeworkDialogOpen(true);
        break;
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this assessment?')) return;

    try {
      await deleteAssessment(id);
      toast.success('Assessment deleted successfully');
      loadAssessments();
    } catch (error) {
      toast.error('Failed to delete assessment');
    }
  };

  const handleStatusChange = async (assessmentId: string, newStatus: string) => {
    try {
      await updateAssessmentStatus(assessmentId, newStatus);
      toast.success(`Assessment status changed to ${newStatus}`);
      loadAssessments();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleViewSubmissions = (assessmentId: string) => {
    setSelectedAssessmentId(assessmentId);
    setSubmissionsDialogOpen(true);
  };

  const handleViewAssessment = (assessmentId: string) => {
    setSelectedAssessmentId(assessmentId);
    setViewDialogOpen(true);
  };

  const handleSuccess = () => {
    loadAssessments();
  };

  // Stats calculations
  const stats = {
    total: assessments.length,
    active: assessments.filter(a => a.status === 'published').length,
    pendingReview: assessments.reduce((sum, a) => sum + (a.total_submissions - a.graded_submissions), 0),
    avgScore: assessments.length > 0
      ? Math.round(assessments.reduce((sum, a) => sum + (a.average_score || 0), 0) / assessments.length)
      : 0,
  };

  // Animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'quiz': return 'bg-[#204B62]/10 text-[#204B62]';
      case 'exam': return 'bg-[#7E0B0B]/10 text-[#7E0B0B]';
      case 'assignment': return 'bg-[#00843D]/10 text-[#00843D]';
      case 'recitation': return 'bg-[#204B62]/10 text-[#204B62]';
      case 'homework': return 'bg-[#C2922E]/10 text-[#C2922E]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-[#00843D]/10 text-[#00843D]';
      case 'draft': return 'bg-gray-100 text-gray-700';
      case 'closed': return 'bg-[#7E0B0B]/10 text-[#7E0B0B]';
      case 'archived': return 'bg-[#C2922E]/10 text-[#C2922E]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    return <FileText className="w-8 h-8" />;
  };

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
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Assessments</h1>
          <p className="text-[#666666]">Create and manage quizzes, exams, and assignments</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Create Assessment
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl rounded-xl p-2"
          >
            <DropdownMenuItem
              onClick={() => handleCreate('quiz')}
              className="cursor-pointer hover:bg-[#204B62]/10 rounded-lg transition-all py-2"
            >
              <FileText className="w-4 h-4 mr-2 text-[#204B62]" />
              Quiz
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleCreate('exam')}
              className="cursor-pointer hover:bg-[#7E0B0B]/10 rounded-lg transition-all py-2"
            >
              <FileText className="w-4 h-4 mr-2 text-[#7E0B0B]" />
              Exam
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleCreate('assignment')}
              className="cursor-pointer hover:bg-[#00843D]/10 rounded-lg transition-all py-2"
            >
              <FileText className="w-4 h-4 mr-2 text-[#00843D]" />
              Assignment
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleCreate('recitation')}
              className="cursor-pointer hover:bg-[#204B62]/10 rounded-lg transition-all py-2"
            >
              <FileText className="w-4 h-4 mr-2 text-[#204B62]" />
              Recitation Evaluation
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleCreate('homework')}
              className="cursor-pointer hover:bg-[#C2922E]/10 rounded-lg transition-all py-2"
            >
              <FileText className="w-4 h-4 mr-2 text-[#C2922E]" />
              Homework
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Assessments', value: stats.total },
          { label: 'Active', value: stats.active },
          { label: 'Pending Review', value: stats.pendingReview },
          { label: 'Avg Score', value: `${stats.avgScore}%` }
        ].map((stat, index) => (
          <motion.div key={index} variants={cardVariants} whileHover={{ y: -5 }} className="rounded-2xl relative overflow-hidden">
            <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all">
              <p className="text-sm text-[#666666] font-medium">{stat.label}</p>
              <p className="text-2xl text-[#333333] mt-1 font-semibold">{stat.value}</p>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
              <Input
                type="search"
                placeholder="Search assessments by title, course, or batch..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#204B62] focus:bg-white/80 transition-all shadow-lg rounded-xl"
              />
            </div>
            <Button variant="outline" className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all">
            All ({assessments.length})
          </TabsTrigger>
          <TabsTrigger value="active" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all">
            Active ({assessments.filter(a => a.status === 'published').length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all">
            Completed ({assessments.filter(a => a.status === 'closed').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {loading ? (
            <div className="text-center py-12 text-[#666666]">Loading assessments...</div>
          ) : filteredAssessments.length === 0 ? (
            <div className="text-center py-12 text-[#666666]">No assessments found</div>
          ) : (
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              {filteredAssessments.map(assessment => (
                <motion.div key={assessment.id} variants={cardVariants} whileHover={{ y: -5 }}>
                  <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl transition-shadow hover:shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex items-start gap-6 relative z-10">
                      <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${getTypeColor(assessment.type)}`}>
                        {getTypeIcon(assessment.type)}
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-[#333333] mb-1">{assessment.title}</h3>
                            <p className="text-[#666666]">{assessment.course_title} • {assessment.batch_name}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getTypeColor(assessment.type)}>
                              {assessment.type}
                            </Badge>

                            {/* Status Dropdown */}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className={`${getStatusColor(assessment.status)} hover:opacity-80`}
                                >
                                  {assessment.status}
                                  <ChevronDown className="w-3 h-3 ml-1" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-40 bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl rounded-xl p-2">
                                <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleStatusChange(assessment.id, 'draft')}>
                                  Draft
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(assessment.id, 'published')}>
                                  Published
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(assessment.id, 'closed')}>
                                  Closed
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(assessment.id, 'archived')}>
                                  Archived
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Actions Dropdown */}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-40 bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl rounded-xl p-2">
                                <DropdownMenuItem onClick={() => handleViewAssessment(assessment.id)}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleEdit(assessment)}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleDelete(assessment.id)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 text-sm text-[#333333] font-medium">
                          <div>
                            <p className="text-xs text-[#666666] mb-1">Total Marks</p>
                            {assessment.total_marks}
                          </div>
                          <div>
                            <p className="text-xs text-[#666666] mb-1">Due Date</p>
                            {new Date(assessment.due_date).toLocaleDateString()}
                          </div>
                          <div>
                            <p className="text-xs text-[#666666] mb-1">Submissions</p>
                            {assessment.total_submissions} / {assessment.total_students}
                          </div>
                          <div>
                            <p className="text-xs text-[#666666] mb-1">Graded</p>
                            {assessment.graded_submissions} / {assessment.total_submissions}
                          </div>
                          <div>
                            <p className="text-xs text-[#666666] mb-1">Avg Score</p>
                            {assessment.average_score > 0 ? `${Math.round(assessment.average_score)}%` : 'N/A'}
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-sm mb-2 text-[#666666]">
                              <span>Submission Progress</span>
                              <span className="text-[#333333]">{Math.round(assessment.submission_percentage || 0)}%</span>
                            </div>
                            <div className="w-full h-2 bg-white/50 rounded-full overflow-hidden shadow-inner">
                              <div
                                className="h-full bg-gradient-to-r from-[#00843D] to-[#00662F] rounded-full shadow-md transition-all"
                                style={{ width: `${assessment.submission_percentage || 0}%` }}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            className="border-white/30 text-[#00843D] hover:bg-gradient-to-r hover:from-[#00843D] hover:to-[#00662F] hover:text-white transition-all"
                            onClick={() => handleViewSubmissions(assessment.id)}
                          >
                            View Submissions
                          </Button>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                    />
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <QuizFormDialog
        open={quizDialogOpen}
        onOpenChange={setQuizDialogOpen}
        onSuccess={handleSuccess}
        editMode={editMode}
        editData={editData}
      />
      <ExamFormDialog
        open={examDialogOpen}
        onOpenChange={setExamDialogOpen}
        onSuccess={handleSuccess}
        editMode={editMode}
        editData={editData}
      />
      <AssignmentFormDialog
        open={assignmentDialogOpen}
        onOpenChange={setAssignmentDialogOpen}
        onSuccess={handleSuccess}
        editMode={editMode}
        editData={editData}
      />
      <RecitationFormDialog
        open={recitationDialogOpen}
        onOpenChange={setRecitationDialogOpen}
        onSuccess={handleSuccess}
        editMode={editMode}
        editData={editData}
      />
      <HomeworkFormDialog
        open={homeworkDialogOpen}
        onOpenChange={setHomeworkDialogOpen}
        onSuccess={handleSuccess}
        editMode={editMode}
        editData={editData}
      />

      {selectedAssessmentId && (
        <>
          <ViewAssessmentDialog
            open={viewDialogOpen}
            onOpenChange={setViewDialogOpen}
            assessmentId={selectedAssessmentId}
          />
          <ViewSubmissionsDialog
            open={submissionsDialogOpen}
            onOpenChange={setSubmissionsDialogOpen}
            assessmentId={selectedAssessmentId}
          />
        </>
      )}
    </div>
  );
}