import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Bookmark, BookmarkCheck, Clock, ExternalLink, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchWomenArticles, staticFallbackArticles, categories, categoryColors } from "../api";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Articles = () => {
  const { t } = useTranslation(); // Initialize translation hook
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [allArticles, setAllArticles] = useState<any[]>(staticFallbackArticles);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const liveData = await fetchWomenArticles();
      setAllArticles([...staticFallbackArticles, ...liveData]);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = allArticles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === "All" || art.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-[#fff9f9] pb-10">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 p-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Link to="/" className="p-2 hover:bg-rose-50 rounded-xl text-gray-500">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-bold text-gray-800 text-lg">{t("Health & Wellness")}</h1>
            <div className="flex-1" />
            <LanguageSwitcher />
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat ? "bg-rose-500 text-white shadow-md" : "bg-gray-100 text-gray-500"
                }`}
              >
                {t(cat)}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw className="animate-spin text-rose-500" /></div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((article, i) => (
                <motion.div key={article.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {article.url ? (
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      <ArticleCard article={article} />
                    </a>
                  ) : (
                    <Link to={`/article/${article.id}`}>
                      <ArticleCard article={article} />
                    </Link>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
};

const ArticleCard = ({ article }: any) => {
  const { t } = useTranslation(); // Initialize translation hook for card
  
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:border-rose-200 transition-all group">
      <div className="flex justify-between items-start mb-2">
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${categoryColors[article.category] || 'bg-gray-50'}`}>
          {t(article.category)}
        </span>
      </div>
      <h3 className="font-bold text-gray-800 text-sm group-hover:text-rose-600">
        {t(article.title)}
        {article.url && <ExternalLink className="inline w-3 h-3 ml-1 opacity-40" />}
      </h3>
      <p className="text-xs text-gray-500 mt-2 line-clamp-2">{t(article.summary)}</p>
      <div className="flex items-center gap-3 mt-4 text-[10px] text-gray-400">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {t(article.readTime)}</span>
        {article.source && <span>{t("via")} {article.source}</span>}
        {!article.url && <span className="text-rose-500 font-bold">{t("Official Guide")}</span>}
      </div>
    </div>
  );
};

export default Articles;