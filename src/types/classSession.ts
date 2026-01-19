export interface Student {
  id: string;
  name: string;
  userId: string;
  initials: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  handRaised: boolean;
  avatar_url?: string | null;
  checkInTime: string | null;
}

export interface ClassResource {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
}

export interface SessionEvent {
  id: string;
  type: 'poll' | 'mcq' | 'hand_raise' | 'q_and_a';
  data: any;
  created_at: string;
  event_type: string;
  description: string;
  
}

export interface TextElement {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
}
