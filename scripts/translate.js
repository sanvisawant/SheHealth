import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

// Initialize Gemini
const genAI = new GoogleGenerativeAI("AIzaSyCDI8zBqEpNR6R-LBARtW6JjkDGci9osSQ");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function translateFile(targetLang) {
  // 1. Read your English file
  // Note: Using 'new URL' helps Node find the path correctly in ES Modules
  const filePath = new URL('../src/locales/en.json', import.meta.url);
  const enData = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const prompt = `
    You are a professional translator. 
    Translate the following JSON object values from English to ${targetLang}.
    Keep the KEYS exactly the same. Return ONLY the JSON.
    JSON: ${JSON.stringify(enData)}
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const translatedText = response.text();
    
    // Clean markdown if Gemini includes it
    const cleanJson = translatedText.replace(/```json|```/g, "").trim();

    // 2. Save the new file
    const outputDir = new URL(`../src/locales/${targetLang.toLowerCase()}.json`, import.meta.url);
    fs.writeFileSync(outputDir, cleanJson);
    console.log(`✅ Successfully generated ${targetLang}.json`);
  } catch (error) {
    console.error("❌ Translation failed:", error);
  }
}

// Run it
translateFile("Marathi");
translateFile("Hindi");