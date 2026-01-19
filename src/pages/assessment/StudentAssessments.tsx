import { useState, useEffect } from 'react';
import { FileText, Clock, Calendar, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { Assessment } from '@/types/assessment';
import { toast } from 'sonner';
import { StudentSubmissionDialog } from './components/submissions/StudentSubmissionDialog';
import { motion, Variants } from 'framer-motion';

export function StudentAssessments() {
  const { fetchStudentAssessments, loading } = useStudentSubmission();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      const data = await fetchStudentAssessments();
      setAssessments(data);
    } catch (error: any) {
      toast.error('Failed to load assessments');
    }
  };

  const filteredAssessments = assessments.filter((a) => {
    if (filterType === 'all') return true;
    return a.type === filterType;
  });

  const getStatusBadge = (assessment: Assessment) => {
    const dueDate = new Date(assessment.due_date);
    const now = new Date();

    if (dueDate < now) {
      return (
        <Badge className="bg-[#7E0B0B]/10 text-[#7E0B0B]">
          <AlertCircle className="w-3 h-3 mr-1" />
          Overdue
        </Badge>
      );
    } else if (dueDate.getTime() - now.getTime() < 24 * 60 * 60 * 1000) {
      return (
        <Badge className="bg-[#C2922E]/10 text-[#C2922E]">
          <Clock className="w-3 h-3 mr-1" />
          Due Soon
        </Badge>
      );
    }
    return (
      <Badge className="bg-[#00843D]/10 text-[#00843D]">
        <CheckCircle className="w-3 h-3 mr-1" />
        Active
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      quiz: 'bg-[#204B62]',
      exam: 'bg-[#7E0B0B]',
      assignment: 'bg-[#00843D]',
      recitation: 'bg-[#204B62]',
      homework: 'bg-[#C2922E]',
    };
    return (
      <Badge className={`${colors[type] || 'bg-gray-500'} text-white`}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    );
  };

  const getTypeIcon = (type: string) => {
    return <FileText className="w-8 h-8" />;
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[var(--color-pure-white)]">
        <div className="flex items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
          <span className="text-lg text-[#666666]">Loading assessments...</span>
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
          <h1 className="text-3xl font-bold text-[#333333] mb-2">My Assessments</h1>
          <p className="text-[#666666]">
            Complete assessments assigned to your batches
          </p>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs value={filterType} onValueChange={setFilterType}>
          <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl p-1">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              All ({assessments.length})
            </TabsTrigger>
            <TabsTrigger
              value="quiz"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              Quizzes
            </TabsTrigger>
            <TabsTrigger
              value="exam"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              Exams
            </TabsTrigger>
            <TabsTrigger
              value="assignment"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              Assignments
            </TabsTrigger>
            <TabsTrigger
              value="recitation"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              Recitations
            </TabsTrigger>
            <TabsTrigger
              value="homework"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
            >
              Homework
            </TabsTrigger>
          </TabsList>

          <TabsContent value={filterType} className="mt-6">
            {filteredAssessments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-12 text-center bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-[#666666]" />
                  <p className="text-lg font-medium text-[#333333]">No assessments found</p>
                  <p className="text-sm text-[#666666] mt-2">
                    Check back later for new assessments
                  </p>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredAssessments.map((assessment, index) => (
                  <motion.div
                    key={assessment.id}
                    variants={cardVariants}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl hover:shadow-2xl transition-all h-full flex flex-col relative overflow-hidden group">
                      {/* Animated gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="space-y-4 flex-1 relative z-10">
                        <div className="flex items-start justify-between gap-4">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${getTypeColor(assessment.type)}`}>
                            {getTypeIcon(assessment.type)}
                          </div>
                          {getTypeBadge(assessment.type)}
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg line-clamp-2 text-[#333333] mb-2">
                            {assessment.title}
                          </h3>
                          <p className="text-sm text-[#666666]">
                            {assessment.course_title} • {assessment.batch_name}
                          </p>
                        </div>

                        {assessment.description && (
                          <p className="text-sm text-[#666666] line-clamp-2">
                            {assessment.description}
                          </p>
                        )}

                        <div className="space-y-2 text-sm text-[#333333]">
                          <div className="flex items-center gap-2 p-2 bg-white/50 rounded-lg">
                            <FileText className="w-4 h-4 text-[#204B62]" />
                            <span className="font-medium">Total Marks: {assessment.total_marks}</span>
                          </div>
                          {assessment.duration_minutes && (
                            <div className="flex items-center gap-2 p-2 bg-white/50 rounded-lg">
                              <Clock className="w-4 h-4 text-[#204B62]" />
                              <span className="font-medium">Duration: {assessment.duration_minutes} mins</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 p-2 bg-white/50 rounded-lg">
                            <Calendar className="w-4 h-4 text-[#204B62]" />
                            <span className="font-medium">
                              Due: {new Date(assessment.due_date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/20 mt-4 relative z-10">
                        {getStatusBadge(assessment)}
                        <Button
                          size="sm"
                          onClick={() => setSelectedAssessment(assessment.id)}
                          className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg transition-all"
                        >
                          Start Assessment
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Submission Dialog */}
      {selectedAssessment && (
        <StudentSubmissionDialog
          open={!!selectedAssessment}
          onOpenChange={(open) => !open && setSelectedAssessment(null)}
          assessmentId={selectedAssessment}
          onSubmitSuccess={() => {
            loadAssessments();
            setSelectedAssessment(null);
          }}
        />
      )}
    </div>
  );
}
