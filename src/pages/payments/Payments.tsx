// import { DollarSign, TrendingUp, CreditCard, Download, Search, Filter } from "lucide-react";
// import { Button } from "../../components/ui/button";
// import { Card } from "../../components/ui/card";
// import { Badge } from "../../components/ui/badge";
// import { Input } from "../../components/ui/input";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "../../components/ui/table";

// const payments = [
//   {
//     id: 1,
//     student: "Fatima Ahmed",
//     course: "Quran Recitation & Tajweed",
//     amount: 450,
//     date: "Nov 15, 2025",
//     status: "completed",
//     method: "Credit Card",
//     invoiceNo: "INV-2025-1234",
//   },
//   {
//     id: 2,
//     student: "Ali Hassan",
//     course: "Arabic Language Bundle",
//     amount: 650,
//     date: "Nov 14, 2025",
//     status: "completed",
//     method: "Bank Transfer",
//     invoiceNo: "INV-2025-1233",
//   },
//   {
//     id: 3,
//     student: "Sarah Ali",
//     course: "Islamic History",
//     amount: 350,
//     date: "Nov 13, 2025",
//     status: "pending",
//     method: "PayPal",
//     invoiceNo: "INV-2025-1232",
//   },
//   {
//     id: 4,
//     student: "Ahmed Khan",
//     course: "Fiqh & Jurisprudence",
//     amount: 500,
//     date: "Nov 12, 2025",
//     status: "completed",
//     method: "Credit Card",
//     invoiceNo: "INV-2025-1231",
//   },
//   {
//     id: 5,
//     student: "Maryam Yusuf",
//     course: "Hifz Program (Monthly)",
//     amount: 800,
//     date: "Nov 10, 2025",
//     status: "completed",
//     method: "Bank Transfer",
//     invoiceNo: "INV-2025-1230",
//   },
//   {
//     id: 6,
//     student: "Omar Abdullah",
//     course: "Islamic Ethics",
//     amount: 300,
//     date: "Nov 8, 2025",
//     status: "failed",
//     method: "Credit Card",
//     invoiceNo: "INV-2025-1229",
//   },
// ];

// const feeStructure = [
//   { category: "Beginner Courses", fee: "$300 - $400", duration: "8-12 weeks" },
//   { category: "Intermediate Courses", fee: "$400 - $600", duration: "12-16 weeks" },
//   { category: "Advanced Courses", fee: "$600 - $800", duration: "16-20 weeks" },
//   { category: "Hifz Program", fee: "$800/month", duration: "Ongoing" },
//   { category: "Private Tutoring", fee: "$100/hour", duration: "Flexible" },
// ];

// const scholarships = [
//   { name: "Excellence Scholarship", discount: "50%", criteria: "Top 10% performance" },
//   { name: "Need-Based Aid", discount: "25-75%", criteria: "Financial need assessment" },
//   { name: "Early Bird Discount", discount: "15%", criteria: "Register 2 weeks early" },
//   { name: "Sibling Discount", discount: "20%", criteria: "Multiple family enrollments" },
// ];

// export function Payments() {
//   return (
//     <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50 min-h-screen">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-[#333333] mb-2">Payments & Finance</h1>
//           <p className="text-[#666666]">Manage payments, invoices, and fee structure</p>
//         </div>
//         <Button className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center">
//           <Download className="w-4 h-4 mr-2" />
//           Export Report
//         </Button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="flex items-start justify-between">
//             <div>
//               <p className="text-sm text-[#666666] mb-1">Total Revenue</p>
//               <p className="text-3xl text-[#333333]">$67,450</p>
//               <p className="text-sm text-green-600 mt-2">↑ 12% from last month</p>
//             </div>
//             <div className="w-12 h-12 bg-gradient-to-br from-[#870A5A] to-[#a30d6f] rounded-lg flex items-center justify-center shadow-lg">
//               <DollarSign className="w-6 h-6 text-white" />
//             </div>
//           </div>
//         </Card>
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="flex items-start justify-between">
//             <div>
//               <p className="text-sm text-[#666666] mb-1">This Month</p>
//               <p className="text-3xl text-[#333333]">$12,850</p>
//               <p className="text-sm text-green-600 mt-2">↑ 8% growth</p>
//             </div>
//             <div className="w-12 h-12 bg-gradient-to-br from-[#441154] to-[#531565] rounded-lg flex items-center justify-center shadow-lg">
//               <TrendingUp className="w-6 h-6 text-white" />
//             </div>
//           </div>
//         </Card>
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="flex items-start justify-between">
//             <div>
//               <p className="text-sm text-[#666666] mb-1">Pending</p>
//               <p className="text-3xl text-[#333333]">$2,150</p>
//               <p className="text-sm text-yellow-600 mt-2">3 payments</p>
//             </div>
//             <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
//               <CreditCard className="w-6 h-6 text-white" />
//             </div>
//           </div>
//         </Card>
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="flex items-start justify-between">
//             <div>
//               <p className="text-sm text-[#666666] mb-1">Failed</p>
//               <p className="text-3xl text-[#333333]">$450</p>
//               <p className="text-sm text-red-600 mt-2">2 transactions</p>
//             </div>
//             <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center shadow-lg">
//               <CreditCard className="w-6 h-6 text-white" />
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Search and Filter */}
//       <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//         <div className="flex items-center gap-4">
//           <div className="flex-1 relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
//             <Input
//               type="search"
//               placeholder="Search by student name, invoice number, or course..."
//               className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#204B62] focus:bg-white/80 transition-all shadow-lg rounded-xl"
//             />
//           </div>
//           <Button variant="outline" className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg">
//             <Filter className="w-4 h-4 mr-2" />
//             Filters
//           </Button>
//         </div>
//       </Card>

//       {/* Recent Payments Table */}
//       <Card className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl overflow-hidden">
//         <div className="p-6 border-b border-white/20">
//           <h2 className="text-xl font-semibold text-[#333333]">Recent Payments</h2>
//         </div>
//         <Table className="bg-transparent">
//           <TableHeader>
//             <TableRow className="bg-[#FFFAF0]">
//               <TableHead className="text-[#333333]">Invoice</TableHead>
//               <TableHead className="text-[#333333]">Student</TableHead>
//               <TableHead className="text-[#333333]">Course</TableHead>
//               <TableHead className="text-[#333333]">Amount</TableHead>
//               <TableHead className="text-[#333333]">Date</TableHead>
//               <TableHead className="text-[#333333]">Method</TableHead>
//               <TableHead className="text-[#333333]">Status</TableHead>
//               <TableHead className="text-[#333333]">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {payments.map((payment) => (
//               <TableRow key={payment.id} className="hover:bg-[#FFFAF0]/50 cursor-pointer">
//                 <TableCell className="text-[#333333]">{payment.invoiceNo}</TableCell>
//                 <TableCell className="text-[#333333]">{payment.student}</TableCell>
//                 <TableCell className="text-[#666666]">{payment.course}</TableCell>
//                 <TableCell className="text-[#333333]">${payment.amount}</TableCell>
//                 <TableCell className="text-[#666666]">{payment.date}</TableCell>
//                 <TableCell className="text-[#666666]">{payment.method}</TableCell>
//                 <TableCell>
//                   <Badge className={`${
//                     payment.status === "completed" ? "bg-green-100 text-green-700" :
//                     payment.status === "pending" ? "bg-yellow-100 text-yellow-700" :
//                     "bg-red-100 text-red-700"
//                   } font-semibold`}>
//                     {payment.status}
//                   </Badge>
//                 </TableCell>
//                 <TableCell>
//                   <Button 
//                     variant="outline" 
//                     size="sm" 
//                     className="border-[#870A5A] text-[#870A5A] hover:bg-gradient-to-r hover:from-[#870A5A] hover:to-[#a30d6f] hover:text-white transition-all"
//                   >
//                     <Download className="w-3 h-3 mr-1" />
//                     Invoice
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </Card>

//       {/* Fee Structure and Scholarships */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Fee Structure */}
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <h2 className="text-xl font-semibold text-[#333333] mb-4">Fee Structure</h2>
//           <div className="space-y-3">
//             {feeStructure.map((item, idx) => (
//               <div key={idx} className="flex items-center justify-between p-4 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner">
//                 <div>
//                   <p className="text-[#333333] font-semibold">{item.category}</p>
//                   <p className="text-sm text-[#666666]">{item.duration}</p>
//                 </div>
//                 <p className="text-lg text-[#870A5A] font-semibold">{item.fee}</p>
//               </div>
//             ))}
//           </div>
//         </Card>

//         {/* Scholarships & Discounts */}
//         <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <h2 className="text-xl font-semibold text-[#333333] mb-4">Scholarships & Discounts</h2>
//           <div className="space-y-3">
//             {scholarships.map((item, idx) => (
//               <div key={idx} className="p-4 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner">
//                 <div className="flex items-start justify-between mb-2">
//                   <p className="text-[#333333] font-semibold">{item.name}</p>
//                   <Badge className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white font-semibold">{item.discount}</Badge>
//                 </div>
//                 <p className="text-sm text-[#666666]">{item.criteria}</p>
//               </div>
//             ))}
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { DollarSign, TrendingUp, CreditCard, Download, Search, Filter, Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { usePayments } from "../../hooks/usePayments";
import { AddPaymentFormDialog } from "./components/AddPaymentFormDialog";
import { AddFeeStructureFormDialog } from "./components/AddFeeStructureFormDialog";
import { AddDiscountFormDialog } from "./components/AddDiscountFormDialog";

export function Payments() {
  const {
    payments,
    feeStructures,
    scholarships,
    statistics,
    loading,
    createPayment,
    createFeeStructure,
    createScholarship,
    deleteFeeStructure,
    deleteScholarship,
    fetchPayments,
  } = usePayments();

  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [showFeeDialog, setShowFeeDialog] = useState(false);
  const [showDiscountDialog, setShowDiscountDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Handle search and filter
  const handleSearch = async () => {
    await fetchPayments({
      status: statusFilter !== 'all' ? statusFilter : undefined,
      search: searchQuery || undefined,
    });
  };

  // Export to CSV
  const handleExport = () => {
    const csv = [
      ['Invoice', 'Student', 'Course', 'Amount', 'Date', 'Method', 'Status'].join(','),
      ...payments.map(p => [
        p.invoice_no,
        p.student_name,
        p.course_name,
        p.amount,
        p.payment_date,
        p.payment_method,
        p.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payments-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00843D] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading payments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Payments & Finance</h1>
          <p className="text-[#666666]">Manage payments, invoices, and fee structure</p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => setShowPaymentDialog(true)}
            className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Payment
          </Button>
          <Button
            onClick={handleExport}
            variant="outline"
            className="shadow-lg"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-[#666666] mb-1">Total Revenue</p>
              <p className="text-3xl text-[#333333]">${statistics?.total_revenue?.toLocaleString() || 0}</p>
              <p className="text-sm text-green-600 mt-2">
                {statistics?.monthly_growth_percentage || 0}% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-lg flex items-center justify-center shadow-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-[#666666] mb-1">This Month</p>
              <p className="text-3xl text-[#333333]">${statistics?.this_month_revenue?.toLocaleString() || 0}</p>
              <p className="text-sm text-green-600 mt-2">
                {statistics?.monthly_growth_percentage || 0}% growth
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-[#7E0B0B] to-[#5e0808] rounded-lg flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-[#666666] mb-1">Pending</p>
              <p className="text-3xl text-[#333333]">${statistics?.pending_amount?.toLocaleString() || 0}</p>
              <p className="text-sm text-yellow-600 mt-2">{statistics?.pending_count || 0} payments</p>
            </div>
            <div className="w-12 h-12 bg-[#C2922E] rounded-lg flex items-center justify-center shadow-lg">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-[#666666] mb-1">Failed</p>
              <p className="text-3xl text-[#333333]">${statistics?.failed_amount?.toLocaleString() || 0}</p>
              <p className="text-sm text-red-600 mt-2">{statistics?.failed_count || 0} transactions</p>
            </div>
            <div className="w-12 h-12 bg-[#7E0B0B] rounded-lg flex items-center justify-center shadow-lg">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
            <Input
              type="search"
              placeholder="Search by student name, invoice number, or course..."
              className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#C2922E] focus:bg-white/80 transition-all shadow-lg rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-white/30 bg-white/40 backdrop-blur-md rounded-xl shadow-lg focus:ring-2 focus:ring-[#C2922E]"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <Button
            onClick={handleSearch}
            variant="outline"
            className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg"
          >
            <Filter className="w-4 h-4 mr-2" />
            Apply
          </Button>
        </div>
      </Card>

      {/* Recent Payments Table */}
      <Card className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/20">
          <h2 className="text-xl font-semibold text-[#333333]">Recent Payments</h2>
        </div>
        <Table className="bg-transparent">
          <TableHeader>
            <TableRow className="bg-[#FFFAF0]">
              <TableHead className="text-[#333333]">Invoice</TableHead>
              <TableHead className="text-[#333333]">Student</TableHead>
              <TableHead className="text-[#333333]">Course</TableHead>
              <TableHead className="text-[#333333]">Amount</TableHead>
              <TableHead className="text-[#333333]">Date</TableHead>
              <TableHead className="text-[#333333]">Method</TableHead>
              <TableHead className="text-[#333333]">Status</TableHead>
              <TableHead className="text-[#333333]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                  No payments found
                </TableCell>
              </TableRow>
            ) : (
              payments.map((payment) => (
                <TableRow key={payment.id} className="hover:bg-[#FFFAF0]/50 cursor-pointer">
                  <TableCell className="text-[#333333]">{payment.invoice_no}</TableCell>
                  <TableCell className="text-[#333333]">{payment.student_name}</TableCell>
                  <TableCell className="text-[#666666]">{payment.course_name}</TableCell>
                  <TableCell className="text-[#333333]">${payment.amount}</TableCell>
                  <TableCell className="text-[#666666]">
                    {new Date(payment.payment_date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-[#666666]">{payment.payment_method}</TableCell>
                  <TableCell>
                    <Badge className={`${payment.status === "completed" ? "bg-green-100 text-green-700" :
                      payment.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                        payment.status === "refunded" ? "bg-blue-100 text-blue-700" :
                          "bg-red-100 text-red-700"
                      } font-semibold`}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#00843D] text-[#00843D] hover:bg-gradient-to-r hover:from-[#00843D] hover:to-[#00662F] hover:text-white transition-all"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Invoice
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Fee Structure and Scholarships */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Structure */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#333333]">Fee Structure</h2>
            <Button
              onClick={() => setShowFeeDialog(true)}
              size="sm"
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
            >
              <Plus className="w-3 h-3 mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-3">
            {feeStructures.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner group">
                <div className="flex-1">
                  <p className="text-[#333333] font-semibold">{item.category}</p>
                  <p className="text-sm text-[#666666]">{item.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-lg text-[#00843D] font-semibold">{item.fee_display}</p>
                  <button
                    onClick={() => deleteFeeStructure(item.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {feeStructures.length === 0 && (
              <p className="text-center text-gray-500 py-4">No fee structures added yet</p>
            )}
          </div>
        </Card>

        {/* Scholarships & Discounts */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#333333]">Scholarships & Discounts</h2>
            <Button
              onClick={() => setShowDiscountDialog(true)}
              size="sm"
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
            >
              <Plus className="w-3 h-3 mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-3">
            {scholarships.map((item) => (
              <div key={item.id} className="p-4 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner group">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-[#333333] font-semibold flex-1">{item.name}</p>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white font-semibold">
                      {item.discount_display}
                    </Badge>
                    <button
                      onClick={() => deleteScholarship(item.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#666666]">{item.criteria}</p>
              </div>
            ))}
            {scholarships.length === 0 && (
              <p className="text-center text-gray-500 py-4">No scholarships added yet</p>
            )}
          </div>
        </Card>
      </div>

      {/* Dialogs */}
      <AddPaymentFormDialog
        open={showPaymentDialog}
        onClose={() => setShowPaymentDialog(false)}
        onSubmit={createPayment}
      />

      <AddFeeStructureFormDialog
        open={showFeeDialog}
        onClose={() => setShowFeeDialog(false)}
        onSubmit={createFeeStructure}
      />

      <AddDiscountFormDialog
        open={showDiscountDialog}
        onClose={() => setShowDiscountDialog(false)}
        onSubmit={createScholarship}
      />
    </div>
  );
}