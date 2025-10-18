import { useState, useEffect } from 'react';
import { ArrowLeft, Filter, Edit, Calendar, MapPin, User, Phone } from 'lucide-react';
import { Language, translate } from '../lib/translations';
import { supabase, Complaint, ComplaintCategory } from '../lib/supabase';

interface AdminDashboardProps {
  language: Language;
  onBack: () => void;
}

export default function AdminDashboard({ language, onBack }: AdminDashboardProps) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [categories, setCategories] = useState<ComplaintCategory[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [newStatus, setNewStatus] = useState('');
  const [comment, setComment] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, [statusFilter]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      let query = supabase.from('complaints').select('*').order('submitted_at', { ascending: false });

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data: complaintsData, error: complaintsError } = await query;

      if (complaintsError) throw complaintsError;
      if (complaintsData) setComplaints(complaintsData);

      const { data: categoriesData } = await supabase
        .from('complaint_categories')
        .select('*');

      if (categoriesData) setCategories(categoriesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return 'Unknown';
    if (language === 'hi') return category.name_hi;
    if (language === 'ta') return category.name_ta;
    return category.name_en;
  };

  const handleUpdateStatus = async () => {
    if (!editingComplaint || !newStatus) return;

    setIsSaving(true);
    try {
      const resolvedAt = newStatus === 'resolved' ? new Date().toISOString() : null;

      const { error: updateError } = await supabase
        .from('complaints')
        .update({
          status: newStatus,
          resolved_at: resolvedAt
        })
        .eq('id', editingComplaint.id);

      if (updateError) throw updateError;

      await supabase
        .from('complaint_updates')
        .insert({
          complaint_id: editingComplaint.id,
          status: newStatus,
          comment: comment || null,
          updated_by: 'admin'
        });

      setEditingComplaint(null);
      setNewStatus('');
      setComment('');
      fetchData();
    } catch (error) {
      console.error('Error updating complaint:', error);
      alert('Error updating complaint. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'escalated':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      language === 'hi' ? 'hi-IN' : language === 'ta' ? 'ta-IN' : 'en-IN',
      { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    );
  };

  const isOverdue = (complaint: Complaint) => {
    return complaint.status !== 'resolved' && new Date(complaint.due_date) < new Date();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        {translate('backToHome', language)}
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">{translate('adminDashboard', language)}</h2>
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">{translate('all', language)}</option>
              <option value="submitted">{translate('submitted', language)}</option>
              <option value="in_progress">{translate('in_progress', language)}</option>
              <option value="resolved">{translate('resolved', language)}</option>
              <option value="escalated">{translate('escalated', language)}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <div className="text-sm text-blue-600 font-medium">Total</div>
            <div className="text-3xl font-bold text-blue-700">{complaints.length}</div>
          </div>
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
            <div className="text-sm text-yellow-600 font-medium">{translate('in_progress', language)}</div>
            <div className="text-3xl font-bold text-yellow-700">
              {complaints.filter(c => c.status === 'in_progress').length}
            </div>
          </div>
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
            <div className="text-sm text-green-600 font-medium">{translate('resolved', language)}</div>
            <div className="text-3xl font-bold text-green-700">
              {complaints.filter(c => c.status === 'resolved').length}
            </div>
          </div>
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
            <div className="text-sm text-red-600 font-medium">Overdue</div>
            <div className="text-3xl font-bold text-red-700">
              {complaints.filter(c => isOverdue(c)).length}
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : (
          <div className="space-y-4">
            {complaints.map((complaint) => (
              <div
                key={complaint.id}
                className={`border-2 rounded-lg p-6 transition-all ${
                  isOverdue(complaint) ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-lg font-bold text-gray-800 mb-1">{complaint.complaint_id}</div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(complaint.status)}`}>
                      {translate(complaint.status, language)}
                    </div>
                    {isOverdue(complaint) && (
                      <span className="ml-2 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                        OVERDUE
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setEditingComplaint(complaint);
                      setNewStatus(complaint.status);
                      setComment('');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    {translate('updateStatus', language)}
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{complaint.citizen_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{complaint.citizen_phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{complaint.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="font-medium">{getCategoryName(complaint.category_id)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(complaint.submitted_at)}
                  </span>
                </div>

                <div className="text-gray-700 bg-gray-50 p-3 rounded-lg text-sm">
                  {complaint.description}
                </div>
              </div>
            ))}

            {complaints.length === 0 && (
              <div className="text-center py-12 text-gray-500">No complaints found</div>
            )}
          </div>
        )}
      </div>

      {editingComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{translate('updateStatus', language)}</h3>
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-2">{editingComplaint.complaint_id}</div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {translate('status', language)}
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="submitted">{translate('submitted', language)}</option>
                <option value="in_progress">{translate('in_progress', language)}</option>
                <option value="resolved">{translate('resolved', language)}</option>
                <option value="escalated">{translate('escalated', language)}</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {translate('addComment', language)}
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleUpdateStatus}
                disabled={isSaving}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSaving ? '...' : translate('save', language)}
              </button>
              <button
                onClick={() => {
                  setEditingComplaint(null);
                  setNewStatus('');
                  setComment('');
                }}
                className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                {translate('cancel', language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
