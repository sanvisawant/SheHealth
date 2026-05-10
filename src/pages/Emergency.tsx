import { Link } from "react-router-dom";
import { ArrowLeft, Phone, MapPin, Ambulance, Shield, ExternalLink, AlertTriangle, Info } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const emergencyContacts = [
  { name: "Emergency (Police/Fire/Ambulance)", number: "112", icon: Phone, urgent: true },
  { name: "Women Helpline", number: "1091", icon: Shield, urgent: true },
  { name: "Ambulance Service", number: "108", icon: Ambulance, urgent: false },
  { name: "National Health Helpline", number: "108", icon: Phone, urgent: false },
  { name: "Domestic Violence Helpline", number: "181", icon: Shield, urgent: false },
  { name: "Child Helpline", number: "1098", icon: Phone, urgent: false },
];

const safetyResources = [
  {
    title: "How to call for help safely",
    description: "Tips for reaching out during emergencies when you may not be able to speak freely.",
    icon: Shield,
    color: "bg-purple-50 text-purple-500",
  },
  {
    title: "First aid basics",
    description: "Essential first aid steps for common health emergencies until professional help arrives.",
    icon: Info,
    color: "bg-blue-50 text-blue-500",
  },
  {
    title: "Know your rights",
    description: "Legal rights and protections available to women under Indian law.",
    icon: AlertTriangle,
    color: "bg-amber-50 text-amber-500",
  },
];

const Emergency = () => {
  const { t } = useTranslation(); // Initialize translation hook

  return (
    <div className="min-h-screen bg-[#fff9f9]">

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-md shadow-red-200">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-3">
          <Link
            to="/"
            className="p-1.5 rounded-xl hover:bg-white/15 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
            <Phone className="w-4 h-4 animate-pulse" />
          </div>
          <div className="flex-1">
            <h1 className="text-sm font-bold leading-tight">{t("Emergency Help")}</h1>
            <p className="text-[10px] opacity-75 leading-tight">{t("Quick access to emergency services")}</p>
          </div>
          <LanguageSwitcher variant="navbar" />
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-5 space-y-5">

        {/* ── ONE-TAP EMERGENCY ── */}
        <motion.a
          href="tel:+919284764846"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="group block relative bg-gradient-to-br from-red-500 via-rose-500 to-red-400 text-white rounded-3xl p-7 text-center shadow-xl shadow-red-200 hover:shadow-2xl hover:shadow-red-200 hover:-translate-y-0.5 transition-all overflow-hidden active:scale-[0.98]"
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/10" aria-hidden="true" />

          <div className="relative z-10">
            <div className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-9 h-9 animate-pulse" />
            </div>
            <p className="text-3xl font-extrabold tracking-tight">{t("Call 112")}</p>
            <p className="text-sm opacity-80 mt-1">{t("Tap to call emergency services immediately")}</p>
            <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              {t("Available 24/7")}
            </div>
          </div>
        </motion.a>

        {/* ── EMERGENCY CONTACTS ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-2.5"
        >
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-1">{t("Emergency Contacts")}</h2>
          <div className="space-y-2">
            {emergencyContacts.map((contact, i) => (
              <motion.a
                key={contact.number}
                href={`tel:${contact.number}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="group flex items-center gap-3.5 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-rose-100 hover:-translate-y-0.5 transition-all active:scale-[0.99]"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${contact.urgent
                  ? "bg-red-50 text-red-500"
                  : "bg-rose-50 text-rose-400"
                  }`}>
                  <contact.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 leading-tight">{t(contact.name)}</p>
                  <p className={`text-xl font-extrabold tracking-tight leading-tight mt-0.5 ${contact.urgent ? "text-red-500" : "text-gray-800"
                    }`}>
                    {contact.number}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-rose-50 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-rose-400" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* ── NEARBY HOSPITALS ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-2.5"
        >
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-1">{t("Nearby Hospitals")}</h2>
          <a
            href="https://www.google.com/maps/search/hospitals+near+me"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-100 hover:-translate-y-0.5 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-800">{t("Find Hospitals Near You")}</p>
              <p className="text-xs text-gray-400 mt-0.5">{t("Opens Google Maps with nearby hospitals")}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-50 transition-colors">
              <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-500" />
            </div>
          </a>
        </motion.section>

        {/* ── SAFETY RESOURCES ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="space-y-2.5"
        >
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-1">{t("Safety Resources")}</h2>
          <div className="space-y-2">
            {safetyResources.map(({ title, description, icon: Icon, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                className="flex items-start gap-3.5 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-800">{t(title)}</h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{t(description)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── BOTTOM NOTE ── */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center">
          <p className="text-xs text-amber-600 font-medium">
            ⚠️ {t("In a life-threatening emergency, always call 100 first.")}
            {" "}{t("Do not delay seeking professional help.")}
          </p>
        </div>
      </main>
    </div>
  );
};

export default Emergency;