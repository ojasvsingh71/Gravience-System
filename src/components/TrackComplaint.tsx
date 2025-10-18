import { useState } from 'react';
import { Search, ArrowLeft, Calendar, MapPin, User, Phone, FileText, Clock } from 'lucide-react';
import { Language, translate } from '../lib/translations';
import { supabase, Complaint, ComplaintCategory, ComplaintUpdate } from '../lib/supabase';

interface TrackComplaintProps {
  language: Language;
  onBack: () => void;
}

export default function TrackComplaint({ language, onBack }: TrackComplaintProps) {
  const [complaintIdInput, setComplaintIdInput] = useState('');
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [category, setCategory] = useState<ComplaintCategory | null>(null);
  const [updates, setUpdates] = useState<ComplaintUpdate[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintIdInput.trim()) return;

    setIsSearching(true);
    setNotFound(false);

    try {
      const { data: complaintData, error: complaintError } = await supabase
        .from('complaints')
        .select('*')
        .eq('complaint_id', complaintIdInput.trim().toUpperCase())
        .maybeSingle();

      if (complaintError) throw complaintError;

      if (!complaintData) {
        setNotFound(true);
        setComplaint(null);
      } else {
        setComplaint(complaintData);

        const { data: categoryData } = await supabase
          .from('complaint_categories')
          .select('*')
          .eq('id', complaintData.category_id)
          .maybeSingle();

        if (categoryData) {
          setCategory(categoryData);
        }

        const { data: updatesData } = await supabase
          .from('complaint_updates')
          .select('*')
          .eq('complaint_id', complaintData.id)
          .order('created_at', { ascending: false });

        if (updatesData) {
          setUpdates(updatesData);
        }
      }
    } catch (error) {
      console.error('Error searching complaint:', error);
      alert('Error searching complaint. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      language === 'hi' ? 'hi-IN' : language === 'ta' ? 'ta-IN' : 'en-IN',
      { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    );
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

  const getCategoryName = (cat: ComplaintCategory) => {
    if (language === 'hi') return cat.name_hi;
    if (language === 'ta') return cat.name_ta;
    return cat.name_en;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        {translate('backToHome', language)}
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">{translate('trackComplaint', language)}</h2>

        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            value={complaintIdInput}
            onChange={(e) => setComplaintIdInput(e.target.value.toUpperCase())}
            placeholder={translate('enterComplaintId', language)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2 font-semibold"
          >
            <Search className="w-5 h-5" />
            {translate('search', language)}
          </button>
        </form>

        {notFound && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-center">
            {translate('complaintNotFound', language)}
          </div>
        )}
      </div>

      {complaint && category && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">{translate('complaintId', language)}</div>
              <div className="text-2xl font-bold text-gray-800">{complaint.complaint_id}</div>
            </div>
            <div className={`px-6 py-2 rounded-full border-2 font-semibold ${getStatusColor(complaint.status)}`}>
              {translate(complaint.status, language)}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('yourName', language)}</div>
                  <div className="font-medium text-gray-800">{complaint.citizen_name}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('phoneNumber', language)}</div>
                  <div className="font-medium text-gray-800">{complaint.citizen_phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('location', language)}</div>
                  <div className="font-medium text-gray-800">{complaint.location}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('category', language)}</div>
                  <div className="font-medium text-gray-800">{getCategoryName(category)}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('submittedOn', language)}</div>
                  <div className="font-medium text-gray-800">{formatDate(complaint.submitted_at)}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">{translate('dueDate', language)}</div>
                  <div className="font-medium text-gray-800">{formatDate(complaint.due_date)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="text-sm text-gray-500 mb-2">{translate('description', language)}</div>
            <div className="text-gray-800 bg-gray-50 p-4 rounded-lg">{complaint.description}</div>
          </div>

          <div className="border-t mt-8 pt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{translate('updates', language)}</h3>
            {updates.length === 0 ? (
              <div className="text-center py-8 text-gray-500">{translate('noUpdates', language)}</div>
            ) : (
              <div className="space-y-4">
                {updates.map((update) => (
                  <div key={update.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full mt-2 ${getStatusColor(update.status).split(' ')[0]}`}></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(update.status)}`}>
                          {translate(update.status, language)}
                        </span>
                        <span className="text-sm text-gray-500">{formatDate(update.created_at)}</span>
                      </div>
                      {update.comment && <div className="text-gray-700 mt-2">{update.comment}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
