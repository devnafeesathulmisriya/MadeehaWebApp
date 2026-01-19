import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';

interface AddFeeStructureFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<{ data: any; error: string | null }>;
}

export function AddFeeStructureFormDialog({ open, onClose, onSubmit }: AddFeeStructureFormDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    fee_min: '',
    fee_max: '',
    fee_display: '',
    duration: '',
    description: '',
    display_order: '0',
  });

  const handleSubmit = async () => {
    if (!formData.category || !formData.fee_min || !formData.fee_display || !formData.duration) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    const result = await onSubmit({
      category: formData.category,
      fee_min: parseFloat(formData.fee_min),
      fee_max: formData.fee_max ? parseFloat(formData.fee_max) : null,
      fee_display: formData.fee_display,
      duration: formData.duration,
      description: formData.description || null,
      display_order: parseInt(formData.display_order),
    });

    setLoading(false);

    if (!result.error) {
      setFormData({
        category: '',
        fee_min: '',
        fee_max: '',
        fee_display: '',
        duration: '',
        description: '',
        display_order: '0',
      });
      onClose();
    } else {
      alert(result.error);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto mx-4">
        <div className="sticky top-0 bg-gradient-to-r from-[#870A5A] to-[#441154] p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Add Fee Structure</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Name *
            </label>
            <Input
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="e.g., Beginner Courses, Hifz Program"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Fee ($) *
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.fee_min}
                onChange={(e) => setFormData({ ...formData, fee_min: e.target.value })}
                placeholder="300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Fee ($)
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.fee_max}
                onChange={(e) => setFormData({ ...formData, fee_max: e.target.value })}
                placeholder="400 (optional)"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Text *
            </label>
            <Input
              value={formData.fee_display}
              onChange={(e) => setFormData({ ...formData, fee_display: e.target.value })}
              placeholder="e.g., $300 - $400, $800/month, $100/hour"
            />
            <p className="text-xs text-gray-500 mt-1">
              How the fee will be displayed to users
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration *
            </label>
            <Input
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g., 8-12 weeks, Ongoing, Flexible"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="Brief description of this fee structure..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#870A5A] focus:border-transparent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Order
            </label>
            <Input
              type="number"
              value={formData.display_order}
              onChange={(e) => setFormData({ ...formData, display_order: e.target.value })}
              placeholder="0"
            />
            <p className="text-xs text-gray-500 mt-1">
              Lower numbers appear first in the list
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A]"
            >
              {loading ? 'Adding...' : 'Add Fee Structure'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}