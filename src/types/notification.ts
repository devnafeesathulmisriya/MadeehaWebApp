export interface Notification {
    id: string;
    user_id: string;
    type: 'enrollment' | 'course_completion' | 'payment' | 'system' | 'assignment';
    title: string;
    message: string;
    is_read: boolean;
    data?: Record<string, any>;
    created_at: string;
}
