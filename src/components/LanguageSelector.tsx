import { Languages } from 'lucide-react';
import { Language } from '../lib/translations';

interface LanguageSelectorProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageSelector({ language, onLanguageChange }: LanguageSelectorProps) {
  const languages = [
    { code: 'en' as Language, label: 'English' },
    { code: 'hi' as Language, label: 'हिंदी' },
    { code: 'ta' as Language, label: 'தமிழ்' }
  ];

  return (
    <div className="flex items-center gap-2">
      <Languages className="w-5 h-5 text-gray-600" />
      <select
        value={language}
        onChange={(e) => onLanguageChange(e.target.value as Language)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
