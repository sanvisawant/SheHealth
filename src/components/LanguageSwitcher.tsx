import { useTranslation } from 'react-i18next';

interface LanguageSwitcherProps {
  variant?: 'default' | 'navbar';
}

const LanguageSwitcher = ({ variant = 'default' }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();

  const baseClasses = "text-[10px] font-bold py-1 px-1.5 rounded-lg outline-none transition-all cursor-pointer";
  const variantClasses = {
    default: "bg-white border border-rose-200 text-gray-700 focus:ring-1 focus:ring-rose-300",
    navbar: "bg-white/20 border border-white/30 text-white focus:ring-1 focus:ring-white/50 backdrop-blur-sm",
  };

  return (
    <select 
      onChange={(e) => i18n.changeLanguage(e.target.value)} 
      value={i18n.language}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      <option value="en" className="text-gray-900">EN</option>
      <option value="mr" className="text-gray-900">मराठी</option>
      <option value="hi" className="text-gray-900">हिन्दी</option>
    </select>
  );
};

export default LanguageSwitcher;
