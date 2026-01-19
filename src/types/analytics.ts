// Analytics Types

export interface EnrollmentDataPoint {
  month: string;
  students: number;
  date: Date;
}

export interface CourseCompletionDataPoint {
  course: string;
  completion: number;
  course_id: string;
  total_students: number;
  completed_students: number;
}

export interface AttendanceDistribution {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  date: Date;
}

export interface TopPerformingCourse {
  id: string;
  title: string;
  completion_rate: number;
  total_students: number;
  enrolled_students: number;
}

export interface BestAttendanceBatch {
  id: string;
  name: string;
  attendance_rate: number;
  total_students: number;
}

export interface QuarterlyGrowth {
  new_students: number;
  growth_percentage: number;
  previous_quarter_students: number;
  current_quarter_students: number;
}

export interface AnalyticsMetrics {
  totalRevenue: number;
  revenueGrowth: number;
  activeStudents: number;
  studentGrowth: number;
  avgCourseCompletion: number;
  completionIncrease: number;
  avgAttendance: number;
  attendanceIncrease: number;
}

export interface AnalyticsData {
  metrics: AnalyticsMetrics;
  enrollmentTrend: EnrollmentDataPoint[];
  courseCompletion: CourseCompletionDataPoint[];
  attendanceDistribution: AttendanceDistribution[];
  revenueTrend: RevenueDataPoint[];
  topPerformingCourse: TopPerformingCourse | null;
  bestAttendanceBatch: BestAttendanceBatch | null;
  quarterlyGrowth: QuarterlyGrowth;
}

export interface DateRange {
  start: Date;
  end: Date;
}