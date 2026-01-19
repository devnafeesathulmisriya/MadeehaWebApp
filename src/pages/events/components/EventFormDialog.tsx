// EventFormDialog.tsx

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, User, Image, Tag } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { Checkbox } from '../../../components/ui/checkbox';
import { Event, CreateEventInput, UpdateEventInput } from '../../../types/event';

interface EventFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateEventInput | UpdateEventInput) => Promise<void>;
  event?: Event | null;
  mode: 'create' | 'edit';
}

export function EventFormDialog({
  isOpen,
  onClose,
  onSubmit,
  event,
  mode,
}: EventFormDialogProps) {
  const [formData, setFormData] = useState<CreateEventInput>({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    capacity: 50,
    category: 'Workshop',
    featured: false,
    speaker: '',
    image_url: '',
    registration_deadline: '',
  });
  const [submitting, setSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (event && mode === 'edit') {
      setFormData({
        title: event.title,
        description: event.description,
        date: event.date,
        time: event.time,
        location: event.location,
        capacity: event.capacity,
        category: event.category,
        featured: event.featured,
        speaker: event.speaker,
        image_url: event.image_url || '',
        registration_deadline: event.registration_deadline || '',
      });
    } else if (mode === 'create') {
      // Reset form for create mode
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        capacity: 50,
        category: 'Workshop',
        featured: false,
        speaker: '',
        image_url: '',
        registration_deadline: '',
      });
    }
  }, [event, mode, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof CreateEventInput, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-green-50 via-amber-50 to-emerald-50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {mode === 'create' ? 'Create New Event' : 'Edit Event'}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {mode === 'create'
              ? 'Fill in the event information to create a new event.'
              : 'Update the event information below.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>

            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#333333]">
                Event Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
                className="bg-white/60 border-white/30"
                placeholder="e.g., Ramadan Preparation Workshop"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-[#333333]">
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
                rows={3}
                className="bg-white/60 border-white/30"
                placeholder="Brief description of the event"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-[#333333]">
                Category <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value: any) => handleChange('category', value)}
              >
                <SelectTrigger className="bg-white/60 border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl">
                  <SelectItem value="Workshop">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Workshop
                    </div>
                  </SelectItem>
                  <SelectItem value="Lecture">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Lecture
                    </div>
                  </SelectItem>
                  <SelectItem value="Competition">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Competition
                    </div>
                  </SelectItem>
                  <SelectItem value="Social">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Social
                    </div>
                  </SelectItem>
                  <SelectItem value="Other">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Other
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date & Time Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Date & Time</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-[#333333]">
                  Date <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    required
                    className="bg-white/60 border-white/30 pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-[#333333]">
                  Time <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                  <Input
                    id="time"
                    value={formData.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    required
                    className="bg-white/60 border-white/30 pl-10"
                    placeholder="e.g., 6:00 PM - 8:00 PM"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="registration_deadline" className="text-[#333333]">
                Registration Deadline (Optional)
              </Label>
              <Input
                id="registration_deadline"
                type="date"
                value={formData.registration_deadline || ''}
                onChange={(e) => handleChange('registration_deadline', e.target.value)}
                className="bg-white/60 border-white/30"
              />
            </div>
          </div>

          {/* Location & Capacity */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Location & Capacity</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location" className="text-[#333333]">
                  Location <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    required
                    className="bg-white/60 border-white/30 pl-10"
                    placeholder="e.g., Main Hall"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity" className="text-[#333333]">
                  Capacity <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => handleChange('capacity', parseInt(e.target.value) || 0)}
                    required
                    min="1"
                    className="bg-white/60 border-white/30 pl-10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Speaker & Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Speaker & Media</h3>

            <div className="space-y-2">
              <Label htmlFor="speaker" className="text-[#333333]">
                Speaker/Instructor <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                <Input
                  id="speaker"
                  value={formData.speaker}
                  onChange={(e) => handleChange('speaker', e.target.value)}
                  required
                  className="bg-white/60 border-white/30 pl-10"
                  placeholder="e.g., Sheikh Ahmad Al-Mansour"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image_url" className="text-[#333333]">
                Image URL (Optional)
              </Label>
              <div className="relative">
                <Image className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                <Input
                  id="image_url"
                  type="url"
                  value={formData.image_url || ''}
                  onChange={(e) => handleChange('image_url', e.target.value)}
                  className="bg-white/60 border-white/30 pl-10"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
          </div>

          {/* Featured */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Settings</h3>

            <div className="flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer bg-white/40 backdrop-blur-sm border-white/50 hover:border-[#870A5A]/50 hover:shadow-md">
              <Checkbox
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked: boolean) => handleChange('featured', checked)}
              />
              <label
                htmlFor="featured"
                className="flex-1 cursor-pointer text-sm font-medium text-[#333333]"
              >
                Mark as Featured Event
                <p className="text-xs text-[#666666] mt-1">
                  Featured events will be highlighted on the events page
                </p>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
              className="border-white/30 bg-white/40 hover:bg-white/60"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg"
            >
              {submitting
                ? 'Saving...'
                : mode === 'create'
                  ? 'Create Event'
                  : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
