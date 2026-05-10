import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Share2, Clock, Calendar } from "lucide-react";
import { articles } from "../data";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const ArticleDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const article = articles.find(a => a.id === id);

  if (!article) return <div className="p-10 text-center">{t("Article not found.")}</div>;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-lg mx-auto">
        {/* Navigation */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-md px-4 py-3 flex justify-between items-center border-b">
          <Link to="/articles" className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          <span className="text-rose-500 text-xs font-bold uppercase tracking-widest">
            {t(article.category)}
          </span>
          <h1 className="text-2xl font-extrabold text-gray-900 mt-2 leading-tight">
            {t(article.title)}
          </h1>
          
          <div className="flex items-center gap-4 mt-4 text-gray-400 text-xs">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {t(article.readTime)}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {t(article.date)}
            </div>
          </div>

          <div className="mt-8 text-gray-700 leading-relaxed space-y-4">
            <p className="font-medium text-gray-900">{t(article.summary)}</p>
            <div className="h-px bg-gray-100 w-full my-6" />
            <p>{t(article.content)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;