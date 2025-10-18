import { FileText, Search, Shield } from 'lucide-react';
import { Language, translate } from '../lib/translations';

interface HomeProps {
  language: Language;
  onNavigate: (page: 'new' | 'track' | 'admin') => void;
}

export default function Home({ language, onNavigate }: HomeProps) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          {translate('appTitle', language)}
        </h1>
        <p className="text-xl text-gray-600">
          {language === 'en' && 'Voice-first grievance system for rural India'}
          {language === 'hi' && 'ग्रामीण भारत के लिए आवाज़-प्रथम शिकायत प्रणाली'}
          {language === 'ta' && 'கிராமப்புற இந்தியாவிற்கான குரல்-முதல் குறைதீர்ப்பு அமைப்பு'}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <button
          onClick={() => onNavigate('new')}
          className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-blue-500"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {translate('newComplaint', language)}
          </h3>
          <p className="text-gray-600">
            {language === 'en' && 'Register a new complaint with voice or text'}
            {language === 'hi' && 'आवाज़ या टेक्स्ट से नई शिकायत दर्ज करें'}
            {language === 'ta' && 'குரல் அல்லது உரையுடன் புதிய புகாரைப் பதிவு செய்யவும்'}
          </p>
        </button>

        <button
          onClick={() => onNavigate('track')}
          className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-green-500"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
            <Search className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {translate('trackComplaint', language)}
          </h3>
          <p className="text-gray-600">
            {language === 'en' && 'Check status of your complaint using ID'}
            {language === 'hi' && 'आईडी का उपयोग करके अपनी शिकायत की स्थिति जांचें'}
            {language === 'ta' && 'ஐடியைப் பயன்படுத்தி உங்கள் புகாரின் நிலையைச் சரிபார்க்கவும்'}
          </p>
        </button>

        <button
          onClick={() => onNavigate('admin')}
          className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-orange-500"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {translate('adminDashboard', language)}
          </h3>
          <p className="text-gray-600">
            {language === 'en' && 'Manage and update complaint status'}
            {language === 'hi' && 'शिकायत की स्थिति प्रबंधित और अपडेट करें'}
            {language === 'ta' && 'புகார் நிலையை நிர்வகித்து புதுப்பிக்கவும்'}
          </p>
        </button>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-100">
          <div className="text-4xl mb-3">🎤</div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' && 'Voice First'}
            {language === 'hi' && 'आवाज़ प्रथम'}
            {language === 'ta' && 'குரல் முதல்'}
          </h4>
          <p className="text-sm text-gray-600">
            {language === 'en' && 'Record complaints in your language'}
            {language === 'hi' && 'अपनी भाषा में शिकायत दर्ज करें'}
            {language === 'ta' && 'உங்கள் மொழியில் புகார்களைப் பதிவு செய்யவும்'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-100">
          <div className="text-4xl mb-3">📱</div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' && 'SMS Updates'}
            {language === 'hi' && 'एसएमएस अपडेट'}
            {language === 'ta' && 'எஸ்எம்எஸ் புதுப்பிப்புகள்'}
          </h4>
          <p className="text-sm text-gray-600">
            {language === 'en' && 'Get status updates on your phone'}
            {language === 'hi' && 'अपने फ़ोन पर स्थिति अपडेट प्राप्त करें'}
            {language === 'ta' && 'உங்கள் தொலைபேசியில் நிலை புதுப்பிப்புகளைப் பெறுங்கள்'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100">
          <div className="text-4xl mb-3">🔒</div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' && 'Offline Support'}
            {language === 'hi' && 'ऑफ़लाइन समर्थन'}
            {language === 'ta' && 'ஆஃப்லைன் ஆதரவு'}
          </h4>
          <p className="text-sm text-gray-600">
            {language === 'en' && 'Works without internet connection'}
            {language === 'hi' && 'इंटरनेट कनेक्शन के बिना काम करता है'}
            {language === 'ta' && 'இணைய இணைப்பு இல்லாமல் வேலை செய்கிறது'}
          </p>
        </div>
      </div>
    </div>
  );
}
