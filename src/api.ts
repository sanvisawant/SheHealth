
export const categories = ["All", "Government Schemes", "Preventive Care", "Nutrition", "Maternal Health", "Mental Health"];

export const categoryColors: Record<string, string> = {
  "Government Schemes": "bg-purple-50 text-purple-600 border-purple-100",
  "Preventive Care": "bg-emerald-50 text-emerald-600 border-emerald-100",
  "Nutrition": "bg-amber-50 text-amber-600 border-amber-100",
  "Maternal Health": "bg-rose-50 text-rose-600 border-rose-100",
  "Mental Health": "bg-blue-50 text-blue-600 border-blue-100",
};

// Static data for sections usually missing from live news
export const staticFallbackArticles = [
  {
    id: "static-1",
    title: "Balanced Diet for Indian Women",
    summary: "A guide on essential nutrients like Iron, Folic Acid, and Calcium specifically for the Indian lifestyle.",
    category: "Nutrition",
    readTime: "5 min",
    content: "Detailed guide on including spinach, dairy, and local grains in your diet..."
  },
  {
    id: "static-2",
    title: "Postpartum Mental Health: You are Not Alone",
    summary: "Understanding the 'Baby Blues' vs. Postpartum Depression and where to find support in Mumbai.",
    category: "Mental Health",
    readTime: "6 min",
    content: "Mental health is as important as physical health after delivery..."
  },
  {
    id: "static-3",
    title: "First Trimester Essentials",
    summary: "Key precautions and mandatory check-ups during the first 12 weeks of pregnancy.",
    category: "Maternal Health",
    readTime: "4 min",
    content: "Visit your nearest health center for your first ANC registration..."
  },
  {
    id: "static-4",
    title: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    summary: "Step-by-step guide to claiming ₹5,000 for your first pregnancy.",
    category: "Government Schemes",
    readTime: "7 min",
    content: "Application process for the PMMVY scheme via local ASHA workers..."
  }
];

export const fetchWomenArticles = async () => {
  const API_KEY = "1851c02e455c4866ae14dc30be934142";
  const query = encodeURIComponent('("women health" OR "maternal wellness" OR "women empowerment") AND India');
  const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== "ok") return [];

    const liveNews = data.articles.slice(0, 10).map((art: any, i: number) => ({
      id: `ext-${i}`,
      title: art.title,
      summary: art.description || "Read the latest update on women's development.",
      category: determineCategory(art.title),
      readTime: "4 min",
      url: art.url,
      source: art.source.name
    }));

    return liveNews;
  } catch (e) {
    console.error("Fetch error:", e);
    return []; // If internet is down, the component will still use staticFallbackArticles
  }
};

const determineCategory = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("scheme") || t.includes("yojana")) return "Government Schemes";
  if (t.includes("mental") || t.includes("stress")) return "Mental Health";
  if (t.includes("nutrition") || t.includes("diet")) return "Nutrition";
  if (t.includes("maternal") || t.includes("pregnant")) return "Maternal Health";
  return "Preventive Care";
};
export const localArticles = [
  { id: "1", title: "Janani Suraksha Yojana – Free Delivery", summary: "Govt scheme for free institutional delivery and cash assistance.", category: "Government Schemes", readTime: "3 min" },
  { id: "2", title: "PCOS Management Guide", summary: "Complete guide on symptoms and lifestyle changes for PCOS.", category: "Preventive Care", readTime: "5 min" },
  { id: "6", title: "Pradhan Mantri Matru Vandana Yojana", summary: "Financial aid of ₹5,000 for pregnant women. Check eligibility.", category: "Government Schemes", readTime: "4 min" },
];

const API_KEY = "1851c02e455c4866ae14dc30be934142";

export const fetchLiveArticles = async () => {
  const query = encodeURIComponent('("women health" OR "maternal wellness" OR "women empowerment") AND India');
  const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.status !== "ok") return [];

    return data.articles.slice(0, 10).map((art: any, i: number) => ({
      id: `live-${i}`,
      title: art.title,
      summary: art.description || "Latest updates on women's well-being and development.",
      category: art.title.toLowerCase().includes("scheme") || art.title.toLowerCase().includes("yojana") 
                ? "Government Schemes" 
                : "Preventive Care",
      readTime: "4 min",
      url: art.url, // This is key for external links
      source: art.source.name
    }));
  } catch (e) {
    return [];
  }
};