// hooks/usePayments.ts
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import type {
  Payment,
  FeeStructure,
  Scholarship,
  PaymentStatistics,
  CreatePaymentInput,
  CreateFeeStructureInput,
  CreateScholarshipInput,
} from '../types/payments';

export function usePayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>([]);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [statistics, setStatistics] = useState<PaymentStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch payments
  const fetchPayments = async (filters?: { status?: string; search?: string }) => {
    try {
      setLoading(true);
      let query = supabase
        .from('payments')
        .select('*')
        .order('payment_date', { ascending: false });

      if (filters?.status && filters.status !== 'all') {
        query = query.eq('status', filters.status);
      }

      if (filters?.search) {
        query = query.or(
          `student_name.ilike.%${filters.search}%,invoice_no.ilike.%${filters.search}%,course_name.ilike.%${filters.search}%`
        );
      }

      const { data, error } = await query;

      if (error) throw error;
      setPayments(data || []);
    } catch (err) {
      console.error('Error fetching payments:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  };

  // Fetch fee structures
  const fetchFeeStructures = async () => {
    try {
      const { data, error } = await supabase
        .from('fee_structures')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setFeeStructures(data || []);
    } catch (err) {
      console.error('Error fetching fee structures:', err);
    }
  };

  // Fetch scholarships
  const fetchScholarships = async () => {
    try {
      const { data, error } = await supabase
        .from('scholarships')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setScholarships(data || []);
    } catch (err) {
      console.error('Error fetching scholarships:', err);
    }
  };

  // Fetch statistics
  const fetchStatistics = async () => {
    try {
      const { data, error } = await supabase
        .from('payment_statistics')
        .select('*')
        .single();

      if (error) throw error;
      setStatistics(data);
    } catch (err) {
      console.error('Error fetching statistics:', err);
    }
  };

  // Create payment
  const createPayment = async (input: CreatePaymentInput) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('payments')
        .insert({
          ...input,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;
      
      await fetchPayments();
      await fetchStatistics();
      return { data, error: null };
    } catch (err) {
      console.error('Error creating payment:', err);
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create payment' };
    }
  };

  // Update payment
  const updatePayment = async (id: string, updates: Partial<Payment>) => {
    try {
      const { error } = await supabase
        .from('payments')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      await fetchPayments();
      await fetchStatistics();
      return { error: null };
    } catch (err) {
      console.error('Error updating payment:', err);
      return { error: err instanceof Error ? err.message : 'Failed to update payment' };
    }
  };

  // Delete payment
  const deletePayment = async (id: string) => {
    try {
      const { error } = await supabase
        .from('payments')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await fetchPayments();
      await fetchStatistics();
      return { error: null };
    } catch (err) {
      console.error('Error deleting payment:', err);
      return { error: err instanceof Error ? err.message : 'Failed to delete payment' };
    }
  };

  // Create fee structure
  const createFeeStructure = async (input: CreateFeeStructureInput) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('fee_structures')
        .insert({
          ...input,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;
      
      await fetchFeeStructures();
      return { data, error: null };
    } catch (err) {
      console.error('Error creating fee structure:', err);
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create fee structure' };
    }
  };

  // Update fee structure
  const updateFeeStructure = async (id: string, updates: Partial<FeeStructure>) => {
    try {
      const { error } = await supabase
        .from('fee_structures')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      await fetchFeeStructures();
      return { error: null };
    } catch (err) {
      console.error('Error updating fee structure:', err);
      return { error: err instanceof Error ? err.message : 'Failed to update fee structure' };
    }
  };

  // Delete fee structure
  const deleteFeeStructure = async (id: string) => {
    try {
      const { error } = await supabase
        .from('fee_structures')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await fetchFeeStructures();
      return { error: null };
    } catch (err) {
      console.error('Error deleting fee structure:', err);
      return { error: err instanceof Error ? err.message : 'Failed to delete fee structure' };
    }
  };

  // Create scholarship
  const createScholarship = async (input: CreateScholarshipInput) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('scholarships')
        .insert({
          ...input,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;
      
      await fetchScholarships();
      return { data, error: null };
    } catch (err) {
      console.error('Error creating scholarship:', err);
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create scholarship' };
    }
  };

  // Update scholarship
  const updateScholarship = async (id: string, updates: Partial<Scholarship>) => {
    try {
      const { error } = await supabase
        .from('scholarships')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      await fetchScholarships();
      return { error: null };
    } catch (err) {
      console.error('Error updating scholarship:', err);
      return { error: err instanceof Error ? err.message : 'Failed to update scholarship' };
    }
  };

  // Delete scholarship
  const deleteScholarship = async (id: string) => {
    try {
      const { error } = await supabase
        .from('scholarships')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await fetchScholarships();
      return { error: null };
    } catch (err) {
      console.error('Error deleting scholarship:', err);
      return { error: err instanceof Error ? err.message : 'Failed to delete scholarship' };
    }
  };

  // Initial load
  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchPayments(),
        fetchFeeStructures(),
        fetchScholarships(),
        fetchStatistics(),
      ]);
    };

    loadData();
  }, []);

  return {
    payments,
    feeStructures,
    scholarships,
    statistics,
    loading,
    error,
    fetchPayments,
    createPayment,
    updatePayment,
    deletePayment,
    createFeeStructure,
    updateFeeStructure,
    deleteFeeStructure,
    createScholarship,
    updateScholarship,
    deleteScholarship,
  };
}