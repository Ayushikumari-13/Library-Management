import { useState, useEffect } from 'react';
import { Member } from '../types';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Omit<Member, 'id'>) => void;
  editMember?: Member | null;
}

export function AddMemberModal({ isOpen, onClose, onSave, editMember }: AddMemberModalProps) {
  const getExpiryDate = (type: Member['membershipType']) => {
    const date = new Date();
    switch (type) {
      case 'Student':
        date.setFullYear(date.getFullYear() + 1);
        break;
      case 'Faculty':
        date.setFullYear(date.getFullYear() + 2);
        break;
      case 'Staff':
        date.setFullYear(date.getFullYear() + 1);
        break;
      case 'Premium':
        date.setFullYear(date.getFullYear() + 3);
        break;
    }
    return date.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<Omit<Member, 'id'>>({
    name: '',
    email: '',
    phone: '',
    address: '',
    membershipType: 'Student',
    joinDate: new Date().toISOString().split('T')[0],
    expiryDate: getExpiryDate('Student'),
    booksIssued: 0,
    status: 'Active',
  });

  useEffect(() => {
    if (editMember) {
      setFormData({
        name: editMember.name,
        email: editMember.email,
        phone: editMember.phone,
        address: editMember.address,
        membershipType: editMember.membershipType,
        joinDate: editMember.joinDate,
        expiryDate: editMember.expiryDate,
        booksIssued: editMember.booksIssued,
        status: editMember.status,
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        membershipType: 'Student',
        joinDate: new Date().toISOString().split('T')[0],
        expiryDate: getExpiryDate('Student'),
        booksIssued: 0,
        status: 'Active',
      });
    }
  }, [editMember, isOpen]);

  const handleMembershipChange = (type: Member['membershipType']) => {
    setFormData({
      ...formData,
      membershipType: type,
      expiryDate: editMember ? formData.expiryDate : getExpiryDate(type),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fadeIn">
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">
              {editMember ? 'Edit Member' : 'Add New Member'}
            </h2>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="Mobile number"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                rows={2}
                placeholder="Enter address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Membership Type *
              </label>
              <select
                required
                value={formData.membershipType}
                onChange={(e) => handleMembershipChange(e.target.value as Member['membershipType'])}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              >
                <option value="Student">Student (1 Year)</option>
                <option value="Faculty">Faculty (2 Years)</option>
                <option value="Staff">Staff (1 Year)</option>
                <option value="Premium">Premium (3 Years)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Member['status'] })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Join Date
              </label>
              <input
                type="date"
                value={formData.joinDate}
                onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date
              </label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Membership Info */}
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <h3 className="font-semibold text-purple-800 mb-2">Membership Benefits</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className={`p-2 rounded-lg ${formData.membershipType === 'Student' ? 'bg-purple-200' : 'bg-white'}`}>
                <p className="font-medium">Student</p>
                <p className="text-gray-600">3 Books</p>
              </div>
              <div className={`p-2 rounded-lg ${formData.membershipType === 'Faculty' ? 'bg-purple-200' : 'bg-white'}`}>
                <p className="font-medium">Faculty</p>
                <p className="text-gray-600">10 Books</p>
              </div>
              <div className={`p-2 rounded-lg ${formData.membershipType === 'Staff' ? 'bg-purple-200' : 'bg-white'}`}>
                <p className="font-medium">Staff</p>
                <p className="text-gray-600">5 Books</p>
              </div>
              <div className={`p-2 rounded-lg ${formData.membershipType === 'Premium' ? 'bg-purple-200' : 'bg-white'}`}>
                <p className="font-medium">Premium</p>
                <p className="text-gray-600">15 Books</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all font-medium shadow-lg"
            >
              {editMember ? 'Update Member' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
