import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next"; // Added import
import { Home } from "lucide-react"; // Added for a better look

const NotFound = () => {
  const { t } = useTranslation(); // Initialize translation hook
  const location = useLocation();

  useEffect(() => {
    // Note: I kept the console error in English as it's for developers
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fff9f9] px-4">
      <div className="text-center">
        <h1 className="mb-2 text-7xl font-extrabold text-rose-500 opacity-20">404</h1>
        
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          {t("Oops! Page not found")}
        </h2>
        
        <p className="mb-8 text-sm text-gray-500 max-w-xs mx-auto">
          {t("The page you are looking for might have been removed or is temporarily unavailable.")}
        </p>

        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-rose-100 hover:-translate-y-0.5 transition-all"
        >
          <Home className="w-4 h-4" />
          {t("Return to Home")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;