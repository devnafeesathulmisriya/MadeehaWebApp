// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Label } from '@/components/ui/label';
// import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
// import { Input } from '@/components/ui/input';
// import { Card } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Assessment, QuizAnswer } from '@/types/assessment';
// import { useStudentSubmission } from '@/hooks/useStudentSubmission';
// import { toast } from 'sonner';
// import { Clock } from 'lucide-react';
// import { motion } from 'framer-motion';

// interface QuizSubmissionFormProps {
//   assessment: Assessment;
//   onSubmitSuccess: () => void;
// }

// export function QuizSubmissionForm({
//   assessment,
//   onSubmitSuccess,
// }: QuizSubmissionFormProps) {
//   const { submitQuiz, loading } = useStudentSubmission();
//   const [answers, setAnswers] = useState<Record<string, string | number>>({});
//   const [timeRemaining, setTimeRemaining] = useState(
//     (assessment.duration_minutes || 0) * 60
//   );

//   const questions = assessment.questions?.questions || [];

//   const handleAnswerChange = (questionId: string, answer: string | number) => {
//     setAnswers((prev) => ({ ...prev, [questionId]: answer }));
//   };

//   const handleSubmit = async () => {
//     try {
//       const quizAnswers: QuizAnswer[] = questions.map((q) => ({
//         question_id: q.id,
//         answer: answers[q.id] || '',
//       }));

//       await submitQuiz(assessment.id, quizAnswers);
//       onSubmitSuccess();
//     } catch (error: any) {
//       toast.error(error.message || 'Failed to submit quiz');
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Timer */}
//       {assessment.duration_minutes && (
//         <Card className="p-4 bg-gradient-to-r from-orange-100/60 to-red-100/60 backdrop-blur-xl border border-orange-200/40 shadow-xl rounded-2xl">
//           <div className="flex items-center gap-3">
//             <Clock className="w-5 h-5 text-orange-600" />
//             <span className="font-semibold text-orange-900">
//               Time Remaining: {Math.floor(timeRemaining / 60)}:
//               {(timeRemaining % 60).toString().padStart(2, '0')}
//             </span>
//           </div>
//         </Card>
//       )}

//       {/* Instructions */}
//       {assessment.instructions && (
//         <Card className="p-5 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <h3 className="font-semibold text-[#333333] mb-3">Instructions</h3>
//           <p className="text-[#666666] whitespace-pre-wrap">{assessment.instructions}</p>
//         </Card>
//       )}

//       {/* Questions */}
//       <div className="space-y-5">
//         {questions.map((question, index) => (
//           <motion.div
//             key={question.id}
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.05 }}
//           >
//             <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl hover:shadow-2xl transition-all">
//               <div className="flex items-start gap-4 mb-4">
//                 <Badge className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white text-lg px-3 py-1">
//                   {index + 1}
//                 </Badge>
//                 <div className="flex-1">
//                   <p className="font-medium text-[#333333] text-lg mb-2">{question.question}</p>
//                   <Badge className="bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
//                     {question.marks} mark{question.marks !== 1 ? 's' : ''}
//                   </Badge>
//                 </div>
//               </div>

//               {question.type === 'mcq' && question.options && (
//                 <RadioGroup
//                   value={answers[question.id]?.toString()}
//                   onValueChange={(value:string) => handleAnswerChange(question.id, parseInt(value))}
//                   className="space-y-3 mt-4"
//                 >
//                   {question.options.map((option, optIndex) => (
//                     <div
//                       key={optIndex}
//                       className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
//                     >
//                       <RadioGroupItem value={optIndex.toString()} id={`${question.id}-${optIndex}`} />
//                       <Label
//                         htmlFor={`${question.id}-${optIndex}`}
//                         className="flex-1 cursor-pointer text-[#333333] font-medium"
//                       >
//                         {option}
//                       </Label>
//                     </div>
//                   ))}
//                 </RadioGroup>
//               )}

//               {question.type === 'true-false' && (
//                 <RadioGroup
//                   value={answers[question.id]?.toString()}
//                   onValueChange={(value : string) => handleAnswerChange(question.id, value)}
//                   className="space-y-3 mt-4"
//                 >
//                   {['True', 'False'].map((option) => (
//                     <div
//                       key={option}
//                       className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
//                     >
//                       <RadioGroupItem value={option} id={`${question.id}-${option}`} />
//                       <Label
//                         htmlFor={`${question.id}-${option}`}
//                         className="flex-1 cursor-pointer text-[#333333] font-medium"
//                       >
//                         {option}
//                       </Label>
//                     </div>
//                   ))}
//                 </RadioGroup>
//               )}

//               {question.type === 'short-answer' && (
//                 <Input
//                   value={answers[question.id] || ''}
//                   onChange={(e) => handleAnswerChange(question.id, e.target.value)}
//                   placeholder="Type your answer..."
//                   className="mt-4 bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl"
//                 />
//               )}
//             </Card>
//           </motion.div>
//         ))}
//       </div>

//       {/* Submit */}
//       <div className="flex gap-3 pt-4">
//         <Button
//           variant="outline"
//           onClick={() => window.history.back()}
//           className="flex-1 border-gray-200 bg-white hover:bg-gray-50 rounded-xl shadow-lg"
//         >
//           Cancel
//         </Button>
//         <Button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg rounded-xl"
//         >
//           {loading ? 'Submitting...' : 'Submit Quiz'}
//         </Button>
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Assessment, QuizAnswer } from '@/types/assessment';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { toast } from 'sonner';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface QuizSubmissionFormProps {
  assessment: Assessment;
  onSubmitSuccess: () => void;
}

export function QuizSubmissionForm({
  assessment,
  onSubmitSuccess,
}: QuizSubmissionFormProps) {
  const { submitQuiz, loading } = useStudentSubmission();
  const [answers, setAnswers] = useState<Record<string, string | number | null>>({});
  const [timeRemaining, setTimeRemaining] = useState(
    (assessment.duration_minutes || 0) * 60
  );

  const questions = assessment.questions?.questions || [];

  // Initialize all answers as null (unanswered)
  useEffect(() => {
    const initialAnswers: Record<string, null> = {};
    questions.forEach((q) => {
      initialAnswers[q.id] = null;
    });
    setAnswers(initialAnswers);
  }, [questions]);

  const handleAnswerChange = (questionId: string, answer: string | number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    try {
      // Check if all questions are answered
      const unansweredCount = Object.values(answers).filter(a => a === null || a === '').length;

      if (unansweredCount > 0) {
        toast.warning(`You have ${unansweredCount} unanswered question(s)`);
        // Optionally, you can prevent submission:
        // return;
      }

      const quizAnswers: QuizAnswer[] = questions.map((q) => ({
        question_id: q.id,
        // Use null coalescing to handle 0 as valid answer
        answer: answers[q.id] ?? '',
      }));

      await submitQuiz(assessment.id, quizAnswers);
      onSubmitSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit quiz');
    }
  };

  return (
    <div className="space-y-6">
      {/* Timer */}
      {assessment.duration_minutes && (
        <Card className="p-4 bg-[#C2922E]/10 border border-[#C2922E]/20 shadow-xl rounded-2xl">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#8B671F]" />
            <span className="font-semibold text-[#8B671F]">
              Time Remaining: {Math.floor(timeRemaining / 60)}:
              {(timeRemaining % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </Card>
      )}

      {/* Instructions */}
      {assessment.instructions && (
        <Card className="p-5 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#333333] mb-3">Instructions</h3>
          <p className="text-[#666666] whitespace-pre-wrap">{assessment.instructions}</p>
        </Card>
      )}

      {/* Questions */}
      <div className="space-y-5">
        {questions.map((question, index) => (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl hover:shadow-2xl transition-all">
              <div className="flex items-start gap-4 mb-4">
                <Badge className="bg-[#204B62] text-white text-lg px-3 py-1">
                  {index + 1}
                </Badge>
                <div className="flex-1">
                  <p className="font-medium text-[#333333] text-lg mb-2">{question.question}</p>
                  <Badge className="bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
                    {question.marks} mark{question.marks !== 1 ? 's' : ''}
                  </Badge>
                </div>
              </div>

              {question.type === 'mcq' && question.options && (
                <RadioGroup
                  value={answers[question.id]?.toString() ?? ''}
                  onValueChange={(value: string) => handleAnswerChange(question.id, parseInt(value))}
                  className="space-y-3 mt-4"
                >
                  {question.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <RadioGroupItem value={optIndex.toString()} id={`${question.id}-${optIndex}`} />
                      <Label
                        htmlFor={`${question.id}-${optIndex}`}
                        className="flex-1 cursor-pointer text-[#333333] font-medium"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {question.type === 'true-false' && (
                <RadioGroup
                  value={answers[question.id]?.toString() ?? ''}
                  onValueChange={(value: string) => handleAnswerChange(question.id, value)}
                  className="space-y-3 mt-4"
                >
                  {['True', 'False'].map((option) => (
                    <div
                      key={option}
                      className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                      <Label
                        htmlFor={`${question.id}-${option}`}
                        className="flex-1 cursor-pointer text-[#333333] font-medium"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {question.type === 'short-answer' && (
                <Input
                  value={answers[question.id]?.toString() ?? ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Type your answer..."
                  className="mt-4 bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl"
                />
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-4">
        <Button
          variant="outline"
          onClick={() => window.history.back()}
          className="flex-1 border-gray-200 bg-white hover:bg-gray-50 rounded-xl shadow-lg"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg rounded-xl"
        >
          {loading ? 'Submitting...' : 'Submit Quiz'}
        </Button>
      </div>
    </div>
  );
}
