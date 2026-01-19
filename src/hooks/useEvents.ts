import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { Event, EventRegistration, CreateEventInput, UpdateEventInput } from '../types/event';

export function useEvents() {
  const { user, profile } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH ALL EVENTS
  // ============================================
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (fetchError) throw fetchError;
      
      // Update status based on date
      const updatedEvents = (data || []).map(event => {
        const eventDate = new Date(event.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (event.status !== 'cancelled' && eventDate < today) {
          return { ...event, status: 'past' as const };
        }
        return event;
      });

      setEvents(updatedEvents);
    } catch (err) {
      console.error('[useEvents] Fetch error:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH USER REGISTRATIONS
  // ============================================
  const fetchUserRegistrations = async () => {
    if (!user) return;

    try {
      const { data, error: fetchError } = await supabase
        .from('event_registrations')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'registered');

      if (fetchError) throw fetchError;
      setRegistrations(data || []);
    } catch (err) {
      console.error('[useEvents] Fetch registrations error:', err);
    }
  };

  // ============================================
  // CREATE EVENT (Admin/Teacher only)
  // ============================================
  const createEvent = async (input: CreateEventInput): Promise<Event | null> => {
    if (!user || !profile) {
      setError('You must be logged in to create events');
      return null;
    }

    if (profile.role !== 'admin' && profile.role !== 'teacher') {
      setError('Only admins and teachers can create events');
      return null;
    }

    try {
      setError(null);

      const { data, error: createError } = await supabase
        .from('events')
        .insert({
          ...input,
          created_by: user.id,
          attendees: 0,
          status: 'upcoming',
          featured: input.featured || false,
        })
        .select()
        .single();

      if (createError) throw createError;

      // Refresh events list
      await fetchEvents();

      return data;
    } catch (err) {
      console.error('[useEvents] Create error:', err);
      setError(err instanceof Error ? err.message : 'Failed to create event');
      return null;
    }
  };

  // ============================================
  // UPDATE EVENT (Admin/Teacher only)
  // ============================================
  const updateEvent = async (eventId: string, updates: UpdateEventInput): Promise<boolean> => {
    if (!user || !profile) {
      setError('You must be logged in to update events');
      return false;
    }

    if (profile.role !== 'admin' && profile.role !== 'teacher') {
      setError('Only admins and teachers can update events');
      return false;
    }

    try {
      setError(null);

      const { error: updateError } = await supabase
        .from('events')
        .update(updates)
        .eq('id', eventId);

      if (updateError) throw updateError;

      // Refresh events list
      await fetchEvents();

      return true;
    } catch (err) {
      console.error('[useEvents] Update error:', err);
      setError(err instanceof Error ? err.message : 'Failed to update event');
      return false;
    }
  };

  // ============================================
  // DELETE EVENT (Admin only)
  // ============================================
  const deleteEvent = async (eventId: string): Promise<boolean> => {
    if (!user || !profile || profile.role !== 'admin') {
      setError('Only admins can delete events');
      return false;
    }

    try {
      setError(null);

      const { error: deleteError } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (deleteError) throw deleteError;

      // Refresh events list
      await fetchEvents();

      return true;
    } catch (err) {
      console.error('[useEvents] Delete error:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete event');
      return false;
    }
  };

  // ============================================
  // REGISTER FOR EVENT
  // ============================================
  const registerForEvent = async (eventId: string): Promise<boolean> => {
    if (!user || !profile) {
      setError('You must be logged in to register for events');
      return false;
    }

    try {
      setError(null);

      // Check if already registered
      const { data: existing } = await supabase
        .from('event_registrations')
        .select('id')
        .eq('event_id', eventId)
        .eq('user_id', user.id)
        .eq('status', 'registered')
        .single();

      if (existing) {
        setError('You are already registered for this event');
        return false;
      }

      // Check capacity
      const event = events.find(e => e.id === eventId);
      if (event && event.attendees >= event.capacity) {
        setError('Event is at full capacity');
        return false;
      }

      // Register
      const { error: registerError } = await supabase
        .from('event_registrations')
        .insert({
          event_id: eventId,
          user_id: user.id,
          user_name: profile.name || 'Unknown',
          user_email: profile.email,
          status: 'registered',
        });

      if (registerError) throw registerError;

      // Refresh events and registrations
      await fetchEvents();
      await fetchUserRegistrations();

      return true;
    } catch (err) {
      console.error('[useEvents] Register error:', err);
      setError(err instanceof Error ? err.message : 'Failed to register for event');
      return false;
    }
  };

  // ============================================
  // CANCEL REGISTRATION
  // ============================================
  const cancelRegistration = async (eventId: string): Promise<boolean> => {
    if (!user) {
      setError('You must be logged in to cancel registration');
      return false;
    }

    try {
      setError(null);

      const { error: cancelError } = await supabase
        .from('event_registrations')
        .update({
          status: 'cancelled',
          cancelled_at: new Date().toISOString(),
        })
        .eq('event_id', eventId)
        .eq('user_id', user.id);

      if (cancelError) throw cancelError;

      // Refresh events and registrations
      await fetchEvents();
      await fetchUserRegistrations();

      return true;
    } catch (err) {
      console.error('[useEvents] Cancel error:', err);
      setError(err instanceof Error ? err.message : 'Failed to cancel registration');
      return false;
    }
  };

  // ============================================
  // CHECK IF USER IS REGISTERED
  // ============================================
  const isRegistered = (eventId: string): boolean => {
    return registrations.some(reg => reg.event_id === eventId);
  };

  // ============================================
  // INITIAL LOAD
  // ============================================
  useEffect(() => {
    fetchEvents();
    if (user) {
      fetchUserRegistrations();
    }
  }, [user]);

  // ============================================
  // REALTIME SUBSCRIPTIONS
  // ============================================
  useEffect(() => {
    // Subscribe to events changes
    const eventsChannel = supabase
      .channel('events_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'events' },
        () => {
          fetchEvents();
        }
      )
      .subscribe();

    // Subscribe to registrations changes
    const registrationsChannel = supabase
      .channel('registrations_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'event_registrations' },
        () => {
          fetchEvents();
          if (user) {
            fetchUserRegistrations();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(eventsChannel);
      supabase.removeChannel(registrationsChannel);
    };
  }, [user]);

  return {
    events,
    registrations,
    loading,
    error,
    createEvent,
    updateEvent,
    deleteEvent,
    registerForEvent,
    cancelRegistration,
    isRegistered,
    refetch: fetchEvents,
  };
}