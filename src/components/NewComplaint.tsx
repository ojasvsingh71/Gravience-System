import { useState, useEffect } from 'react';
import { Send, ArrowLeft, WifiOff } from 'lucide-react';
import { Language, translate } from '../lib/translations';
import { supabase, ComplaintCategory } from '../lib/supabase';
import { saveOfflineComplaint } from '../lib/offlineStorage';
import VoiceRecorder from './VoiceRecorder';
import * as LucideIcons from 'lucide-react';

interface NewComplaintProps {
  language: Language;
  onBack: () => void;
}

export default function NewComplaint({ language, onBack }: NewComplaintProps) {
  const [categories, setCategories] = useState<ComplaintCategory[]>([]);
  const [formData, setFormData] = useState({
    citizen_name: '',
    citizen_phone: '',
    location: '',
    category_id: '',
    description: ''
  });
  const [voiceBlob, setVoiceBlob] = useState<Blob | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showSuccess, setShowSuccess] = useState(false);
  const [complaintId, setComplaintId] = useState('');

  useEffect(() => {
    fetchCategories();

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('complaint_categories')
      .select('*')
      .order('name_en');

    if (data && !error) {
      setCategories(data);
    }
  };

  const handleRecordingComplete = (blob: Blob, duration: number) => {
    setVoiceBlob(blob);
  };

  const getCategoryName = (category: ComplaintCategory) => {
    if (language === 'hi') return category.name_hi;
    if (language === 'ta') return category.name_ta;
    return category.name_en;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.citizen_name || !formData.citizen_phone || !formData.location || !formData.category_id) {
      alert('Please fill all required fields');
      return;
    }

    if (!formData.description && !voiceBlob) {
      alert('Please provide a description or voice recording');
      return;
    }

    setIsSubmitting(true);

    try {
      if (isOffline) {
        saveOfflineComplaint({
          id: crypto.randomUUID(),
          ...formData,
          language,
          voice_blob: voiceBlob || undefined,
          timestamp: new Date().toISOString()
        });
        alert(translate('offlineMode', language));
        resetForm();
      } else {
        const selectedCategory = categories.find(c => c.id === formData.category_id);
        const dueDate = new Date();
        if (selectedCategory) {
          dueDate.setHours(dueDate.getHours() + selectedCategory.sla_hours);
        }

        const { data, error } = await supabase
          .from('complaints')
          .insert({
            ...formData,
            language,
            due_date: dueDate.toISOString(),
            complaint_id: ''
          })
          .select()
          .single();

        if (error) throw error;

        if (data) {
          await supabase
            .from('complaint_updates')
            .insert({
              complaint_id: data.id,
              status: 'submitted',
              comment: 'Complaint submitted successfully',
              updated_by: 'system'
            });

          setComplaintId(data.complaint_id);
          setShowSuccess(true);
        }
      }
    } catch (error) {
      console.error('Error submitting complaint:', error);
      alert('Error submitting complaint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      citizen_name: '',
      citizen_phone: '',
      location: '',
      category_id: '',
      description: ''
    });
    setVoiceBlob(null);
  };

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {translate('successMessage', language)}
          </h2>
          <div className="text-4xl font-bold text-blue-600 mb-4">
            {complaintId}
          </div>
          <p className="text-gray-600 mb-8">
            {translate('smsNotification', language)}
          </p>
          <button
            onClick={() => {
              setShowSuccess(false);
              resetForm();
              onBack();
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {translate('backToHome', language)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        {translate('backToHome', language)}
      </button>

      {isOffline && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3">
          <WifiOff className="w-5 h-5 text-yellow-600" />
          <p className="text-sm text-yellow-800">{translate('offlineMode', language)}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">{translate('newComplaint', language)}</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {translate('yourName', language)} *
            </label>
            <input
              type="text"
              value={formData.citizen_name}
              onChange={(e) => setFormData({ ...formData, citizen_name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {translate('phoneNumber', language)} *
            </label>
            <input
              type="tel"
              value={formData.citizen_phone}
              onChange={(e) => setFormData({ ...formData, citizen_phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {translate('location', language)} *
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {translate('selectCategory', language)} *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((category) => {
                const IconComponent = (LucideIcons as any)[category.icon] || LucideIcons.AlertCircle;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category_id: category.id })}
                    className={`p-4 border-2 rounded-lg transition-all transform hover:scale-105 ${
                      formData.category_id === category.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <IconComponent className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-sm font-medium text-center">{getCategoryName(category)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {translate('recordVoice', language)}
            </label>
            <VoiceRecorder language={language} onRecordingComplete={handleRecordingComplete} />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {translate('orWriteComplaint', language)}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder={translate('describeIssue', language)}
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? '...' : translate('submit', language)}
          </button>
        </form>
      </div>
    </div>
  );
}
