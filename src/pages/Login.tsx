import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Heart, Mail, Lock, User, ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next"; // Added import

const Login = () => {
  const { t } = useTranslation(); // Initialize translation hook
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Wrapped benefits in t() inside the component
  const benefits = [
    t("AI-powered women's health chatbot"),
    t("Access to 50+ curated health articles"),
    t("One-tap emergency services"),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignup) {
        const ok = await signup(name, email, password);
        if (!ok) {
          toast({ 
            title: t("Account already exists"), 
            description: t("Try logging in instead."), 
            variant: "destructive" 
          });
          return;
        }
        toast({ title: t("Welcome! 🎉"), description: t("Your account has been created.") });
      } else {
        const ok = await login(email, password);
        if (!ok) {
          toast({ 
            title: t("Login failed"), 
            description: t("Invalid email or password."), 
            variant: "destructive" 
          });
          return;
        }
        toast({ title: t("Welcome back! 👋") });
      }
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsSignup(!isSignup);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen bg-[#fff9f9] flex flex-col">

      {/* ── DECORATIVE HEADER ── */}
      <div className="relative bg-gradient-to-br from-rose-500 via-pink-500 to-rose-400 px-4 pt-12 pb-20 overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-8 -left-12 w-44 h-44 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute top-8 left-1/2 w-20 h-20 rounded-full bg-white/5" aria-hidden="true" />

        <div className="relative z-10 max-w-md mx-auto text-center text-white">
          <motion.div
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <Heart className="w-8 h-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-extrabold tracking-tight"
          >
            {t("SheHealth")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm opacity-80 mt-1"
          >
            {t("Your trusted health companion")}
          </motion.p>

          {/* Benefits pill list */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-5 flex flex-col gap-2"
          >
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-2 text-left text-xs opacity-85 mx-auto max-w-xs">
                <div className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                </div>
                {b}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── FORM CARD ── */}
      <div className="flex-1 -mt-10 relative z-20 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="max-w-md mx-auto px-4"
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-6">

            {/* Mode toggle tabs */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
              <button
                type="button"
                onClick={() => !loading && setIsSignup(false)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  !isSignup
                    ? "bg-white text-gray-800 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {t("Log In")}
              </button>
              <button
                type="button"
                onClick={() => !loading && setIsSignup(true)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  isSignup
                    ? "bg-white text-gray-800 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {t("Sign Up")}
              </button>
            </div>

            <motion.form
              key={isSignup ? "signup" : "login"}
              initial={{ opacity: 0, x: isSignup ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="space-y-3.5"
            >
              {isSignup && (
                <div className="relative group">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-rose-400 transition-colors" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("Full Name")}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>
              )}

              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-rose-400 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("Email address")}
                  required
                  autoComplete="email"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all"
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-rose-400 transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("Password (min. 6 characters)")}
                  required
                  minLength={6}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-11 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? t("Hide password") : t("Show password")}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl py-3.5 text-sm font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-rose-200 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:transform-none disabled:shadow-none"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {isSignup ? t("Create My Account") : t("Log In to SheHealth")}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={switchMode}
                className="text-xs text-gray-500 hover:text-rose-500 transition-colors"
              >
                {isSignup
                  ? t("Already have an account? Log in")
                  : t("Don't have an account? Sign up free")}
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link
              to="/"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
            >
              ← {t("Continue without account")}
            </Link>
          </div>

          <p className="mt-3 text-center text-[10px] text-gray-300">
            🔒 {t("Your data is private and secure. We never share your health information.")}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;