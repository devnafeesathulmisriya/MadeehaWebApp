// lib/types/payments.ts

export type PaymentStatus = 'completed' | 'pending' | 'failed' | 'refunded';
export type PaymentMethod = 'Credit Card' | 'Debit Card' | 'Bank Transfer' | 'PayPal' | 'Cash' | 'UPI';
export type DiscountType = 'percentage' | 'fixed';

export interface Payment {
  id: string;
  student_id: string;
  student_name: string;
  course_id: string | null;
  course_name: string;
  batch_id: string | null;
  amount: number;
  payment_date: string;
  status: PaymentStatus;
  payment_method: PaymentMethod;
  invoice_no: string;
  transaction_id: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface FeeStructure {
  id: string;
  category: string;
  fee_min: number;
  fee_max: number | null;
  fee_display: string;
  duration: string;
  description: string | null;
  course_id: string | null;
  is_active: boolean;
  display_order: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Scholarship {
  id: string;
  name: string;
  discount_type: DiscountType;
  discount_value: number;
  discount_display: string;
  criteria: string;
  description: string | null;
  is_active: boolean;
  valid_from: string | null;
  valid_until: string | null;
  max_uses: number | null;
  current_uses: number;
  applicable_courses: string[] | null;
  display_order: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaymentStatistics {
  total_transactions: number;
  total_revenue: number;
  this_month_revenue: number;
  pending_amount: number;
  pending_count: number;
  failed_amount: number;
  failed_count: number;
  monthly_growth_percentage: number;
}

export interface CreatePaymentInput {
  student_id: string;
  student_name: string;
  course_id?: string;
  course_name: string;
  batch_id?: string;
  amount: number;
  payment_date: string;
  status: PaymentStatus;
  payment_method: PaymentMethod;
  transaction_id?: string;
  notes?: string;
}

export interface CreateFeeStructureInput {
  category: string;
  fee_min: number;
  fee_max?: number;
  fee_display: string;
  duration: string;
  description?: string;
  course_id?: string;
  display_order?: number;
}

export interface CreateScholarshipInput {
  name: string;
  discount_type: DiscountType;
  discount_value: number;
  discount_display: string;
  criteria: string;
  description?: string;
  valid_from?: string;
  valid_until?: string;
  max_uses?: number;
  applicable_courses?: string[];
  display_order?: number;
}