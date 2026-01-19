// EventViewDialog.tsx

import { X, Calendar, Clock, MapPin, Users, Star, User } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Card } from '../../../components/ui/card';
import { Event } from '../../../types/event';

interface EventViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
  isRegistered: boolean;
  onRegister: () => void;
  onCancelRegistration: () => void;
  canEdit: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function EventViewDialog({
  isOpen,
  onClose,
  event,
  isRegistered,
  onRegister,
  onCancelRegistration,
  canEdit,
  onEdit,
  onDelete,
}: EventViewDialogProps) {
  if (!event) return null;

  const isUpcoming = event.status === 'upcoming';
  const isFull = event.attendees >= event.capacity;
  const capacityPercentage = (event.attendees / event.capacity) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-green-50 via-amber-50 to-emerald-50 p-0">
        {/* Header with Image */}
        {event.image_url ? (
          <div className="relative h-64 w-full">
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-full object-cover rounded-t-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {event.featured && (
              <Badge className="absolute top-4 left-4 bg-yellow-400/90 backdrop-blur-sm text-yellow-900 inline-flex items-center gap-1 shadow-lg">
                <Star className="w-3 h-3 fill-yellow-900" />
                Featured
              </Badge>
            )}

            {event.status !== 'upcoming' && (
              <Badge
                className={`absolute top-4 right-4 backdrop-blur-sm shadow-lg ${event.status === 'past'
                    ? 'bg-gray-400/90 text-white'
                    : 'bg-red-400/90 text-white'
                  }`}
              >
                {event.status === 'past' ? 'Past Event' : 'Cancelled'}
              </Badge>
            )}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-[#870A5A] to-[#441154] text-white p-8 rounded-t-2xl relative">
            {event.featured && (
              <Badge className="bg-white/20 backdrop-blur-sm text-white mb-3 inline-flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                Featured
              </Badge>
            )}

            {event.status !== 'upcoming' && (
              <Badge
                className={`absolute top-4 right-4 backdrop-blur-sm ${event.status === 'past'
                    ? 'bg-white/20 text-white'
                    : 'bg-red-500/80 text-white'
                  }`}
              >
                {event.status === 'past' ? 'Past Event' : 'Cancelled'}
              </Badge>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Title and Category */}
          <DialogHeader>
            <div className="flex items-start justify-between gap-4">
              <DialogTitle className="text-3xl font-bold text-[#333333] flex-1">
                {event.title}
              </DialogTitle>
              <Badge className="bg-[#870A5A]/10 text-[#870A5A] font-semibold border border-[#870A5A]/20">
                {event.category}
              </Badge>
            </div>
          </DialogHeader>

          {/* Description */}
          <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
            <p className="text-[#444444] leading-relaxed">{event.description}</p>
          </Card>

          {/* Event Details */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-[#333333]">Event Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                    <Calendar className="w-5 h-5 text-[#870A5A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#666666] font-medium">Date</p>
                    <p className="text-[#333333] font-semibold">{event.date}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                    <Clock className="w-5 h-5 text-[#870A5A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#666666] font-medium">Time</p>
                    <p className="text-[#333333] font-semibold">{event.time}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                    <MapPin className="w-5 h-5 text-[#870A5A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#666666] font-medium">Location</p>
                    <p className="text-[#333333] font-semibold">{event.location}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                    <User className="w-5 h-5 text-[#870A5A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#666666] font-medium">Speaker</p>
                    <p className="text-[#333333] font-semibold">{event.speaker}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Capacity Progress */}
          <Card className="p-5 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#870A5A]" />
                  <span className="text-sm font-medium text-[#333333]">
                    Registration Status
                  </span>
                </div>
                <span className="text-sm font-semibold text-[#870A5A]">
                  {event.attendees} / {event.capacity}
                </span>
              </div>

              <div className="w-full bg-white/60 rounded-full h-3 overflow-hidden shadow-inner">
                <div
                  className={`h-full rounded-full transition-all shadow-md ${capacityPercentage >= 90
                      ? 'bg-gradient-to-r from-red-500 to-red-600'
                      : capacityPercentage >= 70
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                        : 'bg-gradient-to-r from-green-500 to-green-600'
                    }`}
                  style={{ width: `${Math.min(capacityPercentage, 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-[#666666]">
                  {Math.round(capacityPercentage)}% filled
                </span>
                {isFull && (
                  <Badge className="bg-red-100 text-red-700 border-red-200">
                    Full Capacity
                  </Badge>
                )}
              </div>
            </div>
          </Card>

          {/* Registration Deadline */}
          {event.registration_deadline && isUpcoming && (
            <Card className="p-4 bg-yellow-50/80 border border-yellow-200 rounded-2xl backdrop-blur">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Calendar className="w-4 h-4 text-yellow-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-yellow-900">
                    Registration Deadline
                  </p>
                  <p className="text-sm text-yellow-800 mt-1">
                    {event.registration_deadline}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/30">
            {/* User Actions */}
            {isUpcoming && !isRegistered && (
              <Button
                onClick={onRegister}
                disabled={isFull}
                className="flex-1 bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isFull ? 'Event Full' : 'Register Now'}
              </Button>
            )}

            {isUpcoming && isRegistered && (
              <Button
                onClick={onCancelRegistration}
                variant="outline"
                className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
              >
                Cancel Registration
              </Button>
            )}

            {/* Admin Actions */}
            {canEdit && (
              <>
                <Button
                  onClick={onEdit}
                  variant="outline"
                  className="flex-1 border-[#870A5A]/40 text-[#870A5A] hover:bg-gradient-to-r hover:from-[#870A5A] hover:to-[#a30d6f] hover:text-white transition-all"
                >
                  Edit Event
                </Button>
                <Button
                  onClick={onDelete}
                  variant="outline"
                  className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                >
                  Delete Event
                </Button>
              </>
            )}

            <Button
              onClick={onClose}
              variant="outline"
              className="sm:hidden border-white/30 bg-white/40 hover:bg-white/60"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
