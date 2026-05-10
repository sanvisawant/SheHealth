export type Article = {
  id: string;
  title: string;
  summary: string;
  content: string; // Added for the detail view
  category: string;
  readTime: string;
  date: string;
};

export const categories = ["All", "Government Schemes", "Preventive Care", "Nutrition", "Maternal Health", "Mental Health"];

export const categoryColors: Record<string, string> = {
  "Government Schemes": "bg-purple-50 text-purple-600 border-purple-100",
  "Preventive Care": "bg-emerald-50 text-emerald-600 border-emerald-100",
  "Nutrition": "bg-amber-50 text-amber-600 border-amber-100",
  "Maternal Health": "bg-rose-50 text-rose-600 border-rose-100",
  "Mental Health": "bg-blue-50 text-blue-600 border-blue-100",
};

export const articles: Article[] = [
  { 
    id: "1", 
    title: "Janani Suraksha Yojana – Free Delivery Services", 
    summary: "Learn about the government scheme that provides free institutional delivery and financial assistance.", 
    content: "The Janani Suraksha Yojana (JSY) is a safe motherhood intervention under the National Health Mission. It is being implemented with the objective of reducing maternal and neonatal mortality by promoting institutional delivery among poor pregnant women...",
    category: "Government Schemes", 
    readTime: "3 min",
    date: "Jan 15, 2026"
  },
  // ... add your other articles here with a 'content' field
];