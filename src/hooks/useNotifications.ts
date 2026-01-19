import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import * as api from '../lib/api/notifications';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function useNotifications() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['notifications', user?.id],
        queryFn: api.getNotifications,
        enabled: !!user,
    });

    useEffect(() => {
        if (!user) return;

        const channel = supabase
            .channel('notifications-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'notifications',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    // Check if the change is relevant (e.g., new insert or update)
                    queryClient.invalidateQueries({ queryKey: ['notifications', user.id] });

                    if (payload.eventType === 'INSERT') {
                        toast.info('New Notification', {
                            description: payload.new.message
                        })
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, queryClient]);

    return query;
}

export function useMarkAsRead() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: api.markAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', user?.id] });
        },
        onError: (error) => {
            console.error('Failed to mark notification as read:', error);
        },
    });
}

export function useMarkAllAsRead() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: () => {
            if (!user) throw new Error("User not found");
            return api.markAllAsRead(user.id)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', user?.id] });
            toast.success('All notifications marked as read');
        },
        onError: (error) => {
            console.error('Failed to mark all as read:', error);
            toast.error('Failed to mark notifications as read');
        },
    });
}
