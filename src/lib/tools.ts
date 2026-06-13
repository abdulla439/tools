import {
  Calculator, Heart, Percent, Banknote, QrCode, KeyRound, Type, Hash,
  CaseSensitive, Shuffle, Palette, Fingerprint, Wrench, FileText, Sparkles,
  Search, Code2, Zap, type LucideIcon,
} from "lucide-react";

export type ToolCategory =
  | "Calculators" | "Text Tools" | "Generators" | "SEO Tools" | "Developer Tools" | "Productivity Tools";

export interface Tool {
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
  popular?: boolean;
  featured?: boolean;
  trending?: boolean;
  available: boolean;
}

export const tools: Tool[] = [
  { slug: "age-calculator", title: "Age Calculator", description: "Calculate your exact age in years, months, and days.", category: "Calculators", icon: Calculator, popular: true, featured: true, available: true },
  { slug: "bmi-calculator", title: "BMI Calculator", description: "Body Mass Index calculator with health insights.", category: "Calculators", icon: Heart, popular: true, featured: true, trending: true, available: true },
  { slug: "percentage-calculator", title: "Percentage Calculator", description: "Quickly compute percentages, increases, and decreases.", category: "Calculators", icon: Percent, popular: true, available: true },
  { slug: "loan-calculator", title: "Loan Calculator", description: "Estimate monthly payments and total interest.", category: "Calculators", icon: Banknote, popular: true, featured: true, available: true },
  { slug: "qr-code-generator", title: "QR Code Generator", description: "Generate scannable QR codes from any text or URL.", category: "Generators", icon: QrCode, popular: true, featured: true, trending: true, available: true },
  { slug: "password-generator", title: "Password Generator", description: "Create strong, secure passwords instantly.", category: "Generators", icon: KeyRound, popular: true, trending: true, available: true },
  { slug: "word-counter", title: "Word Counter", description: "Count words, sentences and reading time.", category: "Text Tools", icon: Type, popular: true, available: true },
  { slug: "character-counter", title: "Character Counter", description: "Count characters with and without spaces.", category: "Text Tools", icon: Hash, popular: true, available: true },
  { slug: "text-case-converter", title: "Text Case Converter", description: "Convert text to upper, lower, title and sentence case.", category: "Text Tools", icon: CaseSensitive, popular: true, available: true },
  { slug: "random-name-picker", title: "Random Name Picker", description: "Pick random names fairly from a list.", category: "Productivity Tools", icon: Shuffle, popular: true, available: true },
  { slug: "color-generator", title: "Color Generator", description: "Generate beautiful colors and palettes.", category: "Generators", icon: Palette, popular: true, available: true },
  { slug: "uuid-generator", title: "UUID Generator", description: "Generate v4 UUIDs for development.", category: "Developer Tools", icon: Fingerprint, popular: true, trending: true, available: true },
];

export const categories: { name: ToolCategory; description: string; icon: LucideIcon; color: string }[] = [
  { name: "Calculators", description: "Math, finance & health calculators", icon: Calculator, color: "from-violet-500 to-purple-500" },
  { name: "Text Tools", description: "Manipulate and analyze text", icon: FileText, color: "from-blue-500 to-cyan-500" },
  { name: "Generators", description: "Create QR codes, passwords & more", icon: Sparkles, color: "from-pink-500 to-rose-500" },
  { name: "SEO Tools", description: "Boost your search rankings", icon: Search, color: "from-emerald-500 to-teal-500" },
  { name: "Developer Tools", description: "Utilities built for developers", icon: Code2, color: "from-amber-500 to-orange-500" },
  { name: "Productivity Tools", description: "Get more done, faster", icon: Zap, color: "from-indigo-500 to-blue-500" },
];

export const getToolBySlug = (slug: string) => tools.find(t => t.slug === slug);
export const getToolsByCategory = (cat: ToolCategory) => tools.filter(t => t.category === cat);
export const getRelatedTools = (slug: string, limit = 4) => {
  const tool = getToolBySlug(slug);
  if (!tool) return [];
  return tools.filter(t => t.slug !== slug && t.category === tool.category).slice(0, limit);
};

export { Wrench };
