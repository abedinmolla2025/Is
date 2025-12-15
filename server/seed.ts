import { storage } from "./storage";
import type { InsertIslamicName } from "@shared/schema";

const islamicNamesData: InsertIslamicName[] = [
  { name: "Muhammad", nameArabic: "محمد", meaning: "Praiseworthy, praised", gender: "boy", origin: "Arabic", popularity: 100 },
  { name: "Aisha", nameArabic: "عائشة", meaning: "Living, prosperous, alive", gender: "girl", origin: "Arabic", popularity: 95 },
  { name: "Omar", nameArabic: "عمر", meaning: "Long-lived, flourishing", gender: "boy", origin: "Arabic", popularity: 90 },
  { name: "Fatima", nameArabic: "فاطمة", meaning: "Captivating, one who abstains", gender: "girl", origin: "Arabic", popularity: 95 },
  { name: "Ali", nameArabic: "علي", meaning: "Elevated, sublime, high", gender: "boy", origin: "Arabic", popularity: 92 },
  { name: "Zainab", nameArabic: "زينب", meaning: "Fragrant flower, father's ornament", gender: "girl", origin: "Arabic", popularity: 88 },
  { name: "Ibrahim", nameArabic: "إبراهيم", meaning: "Father of nations", gender: "boy", origin: "Hebrew/Arabic", popularity: 90 },
  { name: "Mariam", nameArabic: "مريم", meaning: "Beloved, wished-for child", gender: "girl", origin: "Hebrew/Arabic", popularity: 92 },
  { name: "Yusuf", nameArabic: "يوسف", meaning: "God increases", gender: "boy", origin: "Hebrew/Arabic", popularity: 88 },
  { name: "Hana", nameArabic: "هناء", meaning: "Happiness, bliss", gender: "girl", origin: "Arabic", popularity: 82 },
  { name: "Ahmed", nameArabic: "أحمد", meaning: "Highly praised, most commendable", gender: "boy", origin: "Arabic", popularity: 90 },
  { name: "Noor", nameArabic: "نور", meaning: "Light, illumination", gender: "unisex", origin: "Arabic", popularity: 85 },
  { name: "Hassan", nameArabic: "حسن", meaning: "Good, beautiful", gender: "boy", origin: "Arabic", popularity: 86 },
  { name: "Khadija", nameArabic: "خديجة", meaning: "Premature baby, trustworthy", gender: "girl", origin: "Arabic", popularity: 84 },
  { name: "Abdullah", nameArabic: "عبد الله", meaning: "Servant of Allah", gender: "boy", origin: "Arabic", popularity: 88 },
  { name: "Sara", nameArabic: "سارة", meaning: "Princess, noble lady", gender: "girl", origin: "Hebrew/Arabic", popularity: 87 },
  { name: "Adam", nameArabic: "آدم", meaning: "First man, made from earth", gender: "boy", origin: "Hebrew/Arabic", popularity: 85 },
  { name: "Zahra", nameArabic: "زهراء", meaning: "Radiant, blooming flower", gender: "girl", origin: "Arabic", popularity: 84 },
  { name: "Hamza", nameArabic: "حمزة", meaning: "Strong, steadfast", gender: "boy", origin: "Arabic", popularity: 82 },
  { name: "Amina", nameArabic: "أمينة", meaning: "Trustworthy, faithful", gender: "girl", origin: "Arabic", popularity: 83 },
  { name: "Bilal", nameArabic: "بلال", meaning: "Water, refreshing", gender: "boy", origin: "Arabic", popularity: 80 },
  { name: "Layla", nameArabic: "ليلى", meaning: "Night, dark beauty", gender: "girl", origin: "Arabic", popularity: 82 },
  { name: "Anas", nameArabic: "أنس", meaning: "Friendliness, affection", gender: "boy", origin: "Arabic", popularity: 78 },
  { name: "Yasmin", nameArabic: "ياسمين", meaning: "Jasmine flower", gender: "girl", origin: "Persian/Arabic", popularity: 81 },
  { name: "Khalid", nameArabic: "خالد", meaning: "Eternal, immortal", gender: "boy", origin: "Arabic", popularity: 80 },
  { name: "Hafsa", nameArabic: "حفصة", meaning: "Young lioness", gender: "girl", origin: "Arabic", popularity: 76 },
  { name: "Zayd", nameArabic: "زيد", meaning: "Growth, increase", gender: "boy", origin: "Arabic", popularity: 75 },
  { name: "Ruqayya", nameArabic: "رقية", meaning: "Gentle, ascent", gender: "girl", origin: "Arabic", popularity: 74 },
  { name: "Salman", nameArabic: "سلمان", meaning: "Safe, peaceful", gender: "boy", origin: "Arabic", popularity: 77 },
  { name: "Sumaya", nameArabic: "سمية", meaning: "Exalted, high above", gender: "girl", origin: "Arabic", popularity: 72 },
  { name: "Tariq", nameArabic: "طارق", meaning: "Morning star, night visitor", gender: "boy", origin: "Arabic", popularity: 74 },
  { name: "Aminah", nameArabic: "أمينة", meaning: "Safe, secure", gender: "girl", origin: "Arabic", popularity: 73 },
  { name: "Ismail", nameArabic: "إسماعيل", meaning: "God will hear", gender: "boy", origin: "Hebrew/Arabic", popularity: 76 },
  { name: "Safiya", nameArabic: "صفية", meaning: "Pure, best friend", gender: "girl", origin: "Arabic", popularity: 71 },
  { name: "Umar", nameArabic: "عمر", meaning: "Life, long-lived", gender: "boy", origin: "Arabic", popularity: 78 },
  { name: "Asiya", nameArabic: "آسية", meaning: "One who tends to the weak", gender: "girl", origin: "Arabic", popularity: 70 },
  { name: "Idris", nameArabic: "إدريس", meaning: "Studious, interpreter", gender: "boy", origin: "Arabic", popularity: 72 },
  { name: "Maryam", nameArabic: "مريم", meaning: "Pious, devoted to God", gender: "girl", origin: "Hebrew/Arabic", popularity: 79 },
  { name: "Sulaiman", nameArabic: "سليمان", meaning: "Man of peace", gender: "boy", origin: "Hebrew/Arabic", popularity: 74 },
  { name: "Asma", nameArabic: "أسماء", meaning: "Excellent, precious", gender: "girl", origin: "Arabic", popularity: 75 },
];

export async function seedDatabase() {
  console.log("Seeding Islamic names...");
  
  try {
    await storage.seedIslamicNames(islamicNamesData);
    console.log(`✓ Seeded ${islamicNamesData.length} Islamic names`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("Seeding complete!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      process.exit(1);
    });
}
