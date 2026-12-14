import { routes } from "./routes";
import { ui } from "../i18n/page";
import icons from "./social-icons.json";
import social from "./social-links.json";
type Lang = "en" | "ar";

const groups = {
  en: { explore: "Explore", resources: "Resources", community: "Community", policies: "Policies", top: "Back to top" },
  ar: { explore: "استكشف", resources: "الموارد", community: "المجتمع", policies: "السياسات", top: "العودة إلى الأعلى" },
};
export const brand = {
  en: { tagline: "AI that stays yours.", description: "Building intelligent experiences around freedom, privacy, and your choices." },
  ar: { tagline: "ذكاء اصطناعي يبقى لك.", description: "نبني تجارب ذكية ترتكز على الحرية والخصوصية وحقك في الاختيار." },
};

export function footerNavigation(lang: Lang) {
  const ar = lang === "ar";
  const site = (id: string, text: string, path: string) => ({ id, text, href: path });
  const previous = ui[lang].footerLinks;
  const existing = (id: string, index: number) => {
    const { href, text } = previous[index];
    return { id, text, href };
  };
  return {
    labels: groups[lang],
    byline: ui[lang].builtBy,
    explore: [
      site("home", ar ? "الرئيسية" : "Home", routes.home[lang]),
      site("products", ar ? "المنتجات" : "Products", routes.productsDesktop[lang]),
      site("about", ar ? "عن لونا" : "About Luna", routes.home[lang] + "#principles"),
      site("features", ar ? "المميزات" : "Features", routes.home[lang] + "#capabilities"),
    ],
    resources: [
      site("downloads", ar ? "التحميل" : "Downloads", routes.downloads[lang]),
      site("docs", ar ? "التوثيق" : "Documentation", routes.docs[lang]),
      existing("release-notes", 0),
      site("requirements", ar ? "متطلبات النظام" : "System requirements", routes.docsDesktop[lang] + "requirements/"),
      site("faq", ar ? "الأسئلة الشائعة" : "FAQ", routes.home[lang] + "#faq"),
      existing("support", 1),
      existing("tester-guide", 3),
    ],
    community: [existing("bug",4),existing("feature-request",5),existing("issues",6)],
    policies: [existing("privacy-security",2),existing("security-policy",7),existing("privacy-policy",8),existing("website-privacy",9),existing("terms",10)],
    social: social.map(({id,text,href}) => ({id,text,href,icon: icons[id as keyof typeof icons]})),
  };
}

