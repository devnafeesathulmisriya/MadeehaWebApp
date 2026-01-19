// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  capacity: number;
  category: 'Workshop' | 'Lecture' | 'Competition' | 'Social' | 'Other';
  status: 'upcoming' | 'past' | 'cancelled';
  featured: boolean;
  speaker: string;
  image_url?: string | null;
  registration_deadline?: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface EventRegistration {
  id: string;
  event_id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  status: 'registered' | 'attended' | 'cancelled';
  registered_at: string;
  cancelled_at?: string | null;
}

export interface CreateEventInput {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  category: Event['category'];
  featured?: boolean;
  speaker: string;
  image_url?: string | null;
  registration_deadline?: string | null;
}

export interface UpdateEventInput extends Partial<CreateEventInput> {
  status?: Event['status'];
}