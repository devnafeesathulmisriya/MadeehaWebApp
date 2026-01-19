import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';

interface AddDiscountFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<{ data: any; error: string | null }>;
}

export function AddDiscountFormDialog({ open, onClose, onSubmit }: AddDiscountFormDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    discount_type: 'percentage' as 'percentage' | 'fixed',
    discount_value: '',
    discount_display: '',
    criteria: '',
    description: '',
    valid_from: '',
    valid_until: '',
    max_uses: '',
    display_order: '0',
  });

  const handleDiscountChange = (value: string, type: 'percentage' | 'fixed') => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      const display = type === 'percentage' ? `${numValue}%` : `$${numValue}`;
      setFormData({
        ...formData,
        discount_value: value,
        discount_display: display,
      });
    } else {
      setFormData({ ...formData, discount_value: value, discount_display: '' });
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.discount_value || !formData.criteria) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    const result = await onSubmit({
      name: formData.name,
      discount_type: formData.discount_type,
      discount_value: parseFloat(formData.discount_value),
      discount_display: formData.discount_display,
      criteria: formData.criteria,
      description: formData.description || null,
      valid_from: formData.valid_from || null,
      valid_until: formData.valid_until || null,
      max_uses: formData.max_uses ? parseInt(formData.max_uses) : null,
      display_order: parseInt(formData.display_order),
    });

    setLoading(false);

    if (!result.error) {
      setFormData({
        name: '',
        discount_type: 'percentage',
        discount_value: '',
        discount_display: '',
        criteria: '',
        description: '',
        valid_from: '',
        valid_until: '',
        max_uses: '',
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
            <h2 className="text-2xl font-bold text-white">Add Scholarship/Discount</h2>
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
              Name *
            </label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Excellence Scholarship, Early Bird Discount"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Type *
              </label>
              <select
                value={formData.discount_type}
                onChange={(e) => {
                  const newType = e.target.value as 'percentage' | 'fixed';
                  setFormData({ ...formData, discount_type: newType });
                  if (formData.discount_value) {
                    handleDiscountChange(formData.discount_value, newType);
                  }
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#870A5A] focus:border-transparent"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Value *
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.discount_value}
                onChange={(e) => handleDiscountChange(e.target.value, formData.discount_type)}
                placeholder={formData.discount_type === 'percentage' ? '50' : '100'}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Text (Auto-generated)
            </label>
            <Input
              value={formData.discount_display}
              readOnly
              placeholder="Will be auto-generated"
              className="bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Eligibility Criteria *
            </label>
            <Input
              value={formData.criteria}
              onChange={(e) => setFormData({ ...formData, criteria: e.target.value })}
              placeholder="e.g., Top 10% performance, Financial need assessment"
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
              placeholder="Additional details about this scholarship/discount..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#870A5A] focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valid From
              </label>
              <Input
                type="date"
                value={formData.valid_from}
                onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valid Until
              </label>
              <Input
                type="date"
                value={formData.valid_until}
                onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Uses
              </label>
              <Input
                type="number"
                value={formData.max_uses}
                onChange={(e) => setFormData({ ...formData, max_uses: e.target.value })}
                placeholder="Leave empty for unlimited"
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
            </div>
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
              {loading ? 'Adding...' : 'Add Discount'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}