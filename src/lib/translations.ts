export type Language = 'en' | 'hi' | 'ta';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    ta: string;
  };
}

export const translations: Translations = {
  appTitle: {
    en: 'Grievance Redressal System',
    hi: 'शिकायत निवारण प्रणाली',
    ta: 'குறைதீர்ப்பு அமைப்பு'
  },
  newComplaint: {
    en: 'New Complaint',
    hi: 'नई शिकायत',
    ta: 'புதிய புகார்'
  },
  trackComplaint: {
    en: 'Track Complaint',
    hi: 'शिकायत ट्रैक करें',
    ta: 'புகாரை கண்காணிக்க'
  },
  adminDashboard: {
    en: 'Admin Dashboard',
    hi: 'व्यवस्थापक डैशबोर्ड',
    ta: 'நிர்வாக பலகை'
  },
  yourName: {
    en: 'Your Name',
    hi: 'आपका नाम',
    ta: 'உங்கள் பெயர்'
  },
  phoneNumber: {
    en: 'Phone Number',
    hi: 'फ़ोन नंबर',
    ta: 'தொலைபேசி எண்'
  },
  location: {
    en: 'Village/Location',
    hi: 'गांव/स्थान',
    ta: 'கிராமம்/இடம்'
  },
  selectCategory: {
    en: 'Select Category',
    hi: 'श्रेणी चुनें',
    ta: 'வகையைத் தேர்ந்தெடுக்கவும்'
  },
  recordVoice: {
    en: 'Record Voice Complaint',
    hi: 'आवाज़ में शिकायत रिकॉर्ड करें',
    ta: 'குரல் புகாரை பதிவு செய்யவும்'
  },
  startRecording: {
    en: 'Start Recording',
    hi: 'रिकॉर्डिंग शुरू करें',
    ta: 'பதிவை தொடங்கு'
  },
  stopRecording: {
    en: 'Stop Recording',
    hi: 'रिकॉर्डिंग बंद करें',
    ta: 'பதிவை நிறுத்து'
  },
  orWriteComplaint: {
    en: 'Or Write Your Complaint',
    hi: 'या अपनी शिकायत लिखें',
    ta: 'அல்லது உங்கள் புகாரை எழுதுங்கள்'
  },
  describeIssue: {
    en: 'Describe your issue...',
    hi: 'अपनी समस्या बताएं...',
    ta: 'உங்கள் பிரச்சினையை விவரிக்கவும்...'
  },
  submit: {
    en: 'Submit Complaint',
    hi: 'शिकायत सबमिट करें',
    ta: 'புகாரை சமர்ப்பிக்கவும்'
  },
  complaintId: {
    en: 'Complaint ID',
    hi: 'शिकायत आईडी',
    ta: 'புகார் எண்'
  },
  enterComplaintId: {
    en: 'Enter complaint ID (e.g., GRV-2024-00001)',
    hi: 'शिकायत आईडी दर्ज करें (जैसे, GRV-2024-00001)',
    ta: 'புகார் எண்ணை உள்ளிடவும் (எ.கா., GRV-2024-00001)'
  },
  search: {
    en: 'Search',
    hi: 'खोजें',
    ta: 'தேடு'
  },
  status: {
    en: 'Status',
    hi: 'स्थिति',
    ta: 'நிலை'
  },
  submitted: {
    en: 'Submitted',
    hi: 'प्रस्तुत',
    ta: 'சமர்ப்பிக்கப்பட்டது'
  },
  in_progress: {
    en: 'In Progress',
    hi: 'प्रगति पर है',
    ta: 'செயல்பாட்டில் உள்ளது'
  },
  resolved: {
    en: 'Resolved',
    hi: 'हल हो गया',
    ta: 'தீர்க்கப்பட்டது'
  },
  escalated: {
    en: 'Escalated',
    hi: 'बढ़ाया गया',
    ta: 'உயர்த்தப்பட்டது'
  },
  category: {
    en: 'Category',
    hi: 'श्रेणी',
    ta: 'வகை'
  },
  submittedOn: {
    en: 'Submitted On',
    hi: 'प्रस्तुत किया गया',
    ta: 'சமர்ப்பிக்கப்பட்ட தேதி'
  },
  dueDate: {
    en: 'Due Date',
    hi: 'नियत तिथि',
    ta: 'காலக்கெடு'
  },
  description: {
    en: 'Description',
    hi: 'विवरण',
    ta: 'விளக்கம்'
  },
  updates: {
    en: 'Updates',
    hi: 'अपडेट',
    ta: 'புதுப்பிப்புகள்'
  },
  noUpdates: {
    en: 'No updates yet',
    hi: 'अभी तक कोई अपडेट नहीं',
    ta: 'இதுவரை புதுப்பிப்புகள் இல்லை'
  },
  backToHome: {
    en: 'Back to Home',
    hi: 'होम पर वापस जाएं',
    ta: 'முகப்புக்குத் திரும்பு'
  },
  complaintNotFound: {
    en: 'Complaint not found',
    hi: 'शिकायत नहीं मिली',
    ta: 'புகார் கிடைக்கவில்லை'
  },
  offlineMode: {
    en: 'Offline Mode - Your complaint will be submitted when you are back online',
    hi: 'ऑफ़लाइन मोड - आपकी शिकायत ऑनलाइन होने पर सबमिट हो जाएगी',
    ta: 'ஆஃப்லைன் பயன்முறை - நீங்கள் ஆன்லைனில் இருக்கும்போது உங்கள் புகார் சமர்ப்பிக்கப்படும்'
  },
  successMessage: {
    en: 'Complaint submitted successfully! Your complaint ID is:',
    hi: 'शिकायत सफलतापूर्वक सबमिट की गई! आपकी शिकायत आईडी है:',
    ta: 'புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது! உங்கள் புகார் எண்:'
  },
  smsNotification: {
    en: 'You will receive SMS updates on this number',
    hi: 'आपको इस नंबर पर एसएमएस अपडेट मिलेंगे',
    ta: 'இந்த எண்ணில் எஸ்எம்எஸ் புதுப்பிப்புகளைப் பெறுவீர்கள்'
  },
  allComplaints: {
    en: 'All Complaints',
    hi: 'सभी शिकायतें',
    ta: 'அனைத்து புகார்கள்'
  },
  filterByStatus: {
    en: 'Filter by Status',
    hi: 'स्थिति के अनुसार फ़िल्टर करें',
    ta: 'நிலை மூலம் வடிகட்டு'
  },
  all: {
    en: 'All',
    hi: 'सभी',
    ta: 'அனைத்தும்'
  },
  updateStatus: {
    en: 'Update Status',
    hi: 'स्थिति अपडेट करें',
    ta: 'நிலையை புதுப்பிக்கவும்'
  },
  addComment: {
    en: 'Add Comment',
    hi: 'टिप्पणी जोड़ें',
    ta: 'கருத்து சேர்க்கவும்'
  },
  save: {
    en: 'Save',
    hi: 'सहेजें',
    ta: 'சேமி'
  },
  cancel: {
    en: 'Cancel',
    hi: 'रद्द करें',
    ta: 'ரத்து செய்'
  }
};

export const translate = (key: string, lang: Language): string => {
  return translations[key]?.[lang] || translations[key]?.en || key;
};
