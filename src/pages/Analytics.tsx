
import { TrendingUp, Users, BookOpen, DollarSign, RefreshCw, AlertCircle } from "lucide-react";
import { Card } from "../components/ui/card";
import { StatCard } from "../components/dashboard/StatCard";
import { useAnalytics } from "../hooks/useAnalytics";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export function Analytics() {
  const { data, loading, error, refetch } = useAnalytics();

  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-transparent flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00843D] mx-auto mb-4"></div>
          <p className="text-[#666666]">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 min-h-screen bg-transparent flex items-center justify-center">
        <Card className="p-8 bg-white/40 backdrop-blur-xl border border-red-200 shadow-xl rounded-2xl max-w-md">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#333333] mb-2">Error Loading Analytics</h3>
            <p className="text-[#666666] mb-4">{error}</p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-[#00843D] text-white rounded-lg hover:bg-[#00662F] transition-colors"
            >
              Retry
            </button>
          </div>
        </Card>
      </div>
    );
  }

  if (!data) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Analytics Dashboard</h1>
          <p className="text-[#666666]">Track performance metrics and insights</p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-white/60 hover:bg-white/80 backdrop-blur-xl border border-white/20 rounded-lg shadow-md transition-all"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(data.metrics.totalRevenue)}
          icon={DollarSign}
          trend={{
            value: `${data.metrics.revenueGrowth.toFixed(1)}% from last quarter`,
            positive: data.metrics.revenueGrowth > 0
          }}
          color="maroon"
        />
        <StatCard
          title="Active Students"
          value={data.metrics.activeStudents.toLocaleString()}
          icon={Users}
          trend={{
            value: `${data.metrics.studentGrowth.toFixed(1)}% growth`,
            positive: data.metrics.studentGrowth > 0
          }}
          color="purple"
        />
        <StatCard
          title="Course Completion"
          value={`${data.metrics.avgCourseCompletion.toFixed(1)}% `}
          icon={BookOpen}
          trend={{
            value: `${data.metrics.completionIncrease.toFixed(1)}% increase`,
            positive: true
          }}
          color="teal"
        />
        <StatCard
          title="Avg Attendance"
          value={`${data.metrics.avgAttendance.toFixed(1)}% `}
          icon={TrendingUp}
          trend={{
            value: `${data.metrics.attendanceIncrease.toFixed(1)}% increase`,
            positive: true
          }}
          color="maroon"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Enrollment Trend */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <h2 className="text-xl font-semibold text-[#333333] mb-6">Student Enrollment Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0D5CC" />
              <XAxis dataKey="month" stroke="#666666" />
              <YAxis stroke="#666666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E0D5CC",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="students"
                stroke="#00843D"
                strokeWidth={3}
                name="New Students"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Course Completion Rates */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <h2 className="text-xl font-semibold text-[#333333] mb-6">Course Completion Rates</h2>
          {data.courseCompletion.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.courseCompletion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0D5CC" />
                <XAxis
                  dataKey="course"
                  stroke="#666666"
                  angle={-15}
                  textAnchor="end"
                  height={80}
                  interval={0}
                />
                <YAxis stroke="#666666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E0D5CC",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name, props) => [
                    `${value}% `,
                    `Completion(${props.payload.completed_students} / ${props.payload.total_students} students)`
                  ]}
                />
                <Legend />
                <Bar
                  dataKey="completion"
                  fill="#204B62"
                  name="Completion %"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-[#666666]">
              No course completion data available
            </div>
          )}
        </Card>

        {/* Attendance Distribution */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <h2 className="text-xl font-semibold text-[#333333] mb-6">Attendance Distribution</h2>
          {data.attendanceDistribution.length > 0 &&
            data.attendanceDistribution.some(item => item.value > 0) ? (
            <>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data.attendanceDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) =>
                      `${name.split(' ')[0]}: ${percentage.toFixed(0)}% `
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.attendanceDistribution.map((entry, index) => (
                      <Cell key={`cell - ${index} `} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E0D5CC",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {data.attendanceDistribution.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[#666666]">{item.name}</span>
                    </div>
                    <span className="text-[#333333]">{item.value} students</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-[#666666]">
              No attendance data available
            </div>
          )}
        </Card>

        {/* Revenue Growth */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <h2 className="text-xl font-semibold text-[#333333] mb-6">Revenue Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0D5CC" />
              <XAxis dataKey="month" stroke="#666666" />
              <YAxis stroke="#666666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E0D5CC",
                  borderRadius: "8px",
                }}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Legend />
              <Bar
                dataKey="revenue"
                fill="#C2922E"
                name="Monthly Revenue"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-gradient-to-br from-[#00843D] to-[#00662F] text-white rounded-2xl shadow-lg">
          <h3 className="text-lg mb-2 font-semibold">Top Performing Course</h3>
          {data.topPerformingCourse ? (
            <>
              <p className="text-2xl mb-2 font-bold">{data.topPerformingCourse.title}</p>
              <p className="text-sm text-white/80">
                {data.topPerformingCourse.completion_rate}% completion rate • {data.topPerformingCourse.total_students} students
              </p>
            </>
          ) : (
            <p className="text-sm text-white/80">No data available</p>
          )}
        </Card>

        <Card className="p-6 bg-gradient-to-br from-[#7E0B0B] to-[#5e0808] text-white rounded-2xl shadow-lg">
          <h3 className="text-lg mb-2 font-semibold">Best Attendance Batch</h3>
          {data.bestAttendanceBatch ? (
            <>
              <p className="text-2xl mb-2 font-bold">{data.bestAttendanceBatch.name}</p>
              <p className="text-sm text-white/80">
                {data.bestAttendanceBatch.attendance_rate}% attendance • {data.bestAttendanceBatch.total_students} students
              </p>
            </>
          ) : (
            <p className="text-sm text-white/80">No data available</p>
          )}
        </Card>

        <Card className="p-6 bg-gradient-to-br from-[#C2922E] to-[#a07621] text-white rounded-2xl shadow-lg">
          <h3 className="text-lg mb-2 font-semibold">Growth This Quarter</h3>
          <p className="text-2xl mb-2 font-bold">+{data.quarterlyGrowth.new_students} Students</p>
          <p className="text-sm text-white/80">
            {data.quarterlyGrowth.growth_percentage}% increase from last quarter
          </p>
        </Card>
      </div>
    </div>
  );
}