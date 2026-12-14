import { routes } from "./routes";

const labels = {
  en: ["Products", "About Luna", "Privacy", "Docs", "Support", "Downloads", "Menu", "Luna AI Core home"],
  ar: ["المنتجات", "عن لونا", "الخصوصية", "الوثائق", "الدعم", "التنزيلات", "القائمة", "Luna AI Core — الرئيسية"],
};

export function navigation(lang: "en" | "ar", path: string) {
  const text = labels[lang];
  const home = routes.home[lang];
  const links = [
    { id: "products", href: routes.productsDesktop[lang] },
    { id: "about", href: home + "#principles" },
    { id: "privacy", href: routes.privacySecurity[lang] },
    { id: "docs", href: routes.docs[lang] },
    { id: "support", href: routes.support[lang] },
    { id: "downloads", href: routes.downloads[lang] },
  ].map((link, index) => {
    const exact = path === link.href;
    const descendant = ["products", "docs", "support"].includes(link.id) && path.startsWith(link.href);
    const privacyPolicy = link.id === "privacy" && [routes.legalPrivacy[lang], routes.legalSecurity[lang], routes.legalWebsitePrivacy[lang]].some(route => route === path);
    const parent = !exact && (descendant || privacyPolicy);
    return { ...link, label: text[index], exact, parent };
  });
  return { home, links: links.slice(0, 5), download: links[5], menu: text[6], brand: text[7] };
}

const homeAnchors = ["ambient", "quick-ask", "capabilities", "principles", "core", "faq", "download"];
const startAnchors = ["meet", "features", "showcase", "privacy", "modes", "compare", "providers", "tech", "requirements", "faq", "get"];
const productAnchors = ["meet", "features", "showcase", "modes", "compare", "tech"];

// Pairs are semantic translations, checked against both rendered articles before use.
const translatedArticleAnchors: Record<string, [string, string][]> = {
  requirements: [
    ["operating-system", "نظام-التشغيل"],
    ["graphics-card", "بطاقة-الرسومات"],
    ["vision-files", "ملفات-الرؤية"],
    ["no-graphics-card", "بدون-بطاقة-رسومات"],
    ["disk-space", "مساحة-القرص"],
    ["internet", "الإنترنت"],
    ["the-nvidia-engine", "محرّك-nvidia"],
  ],
  install: [
    ["install-luna", "تثبيت-لونا"],
    ["windows-smartscreen", "تحذير-smartscreen"],
    ["first-run", "التشغيل-لأول-مرة"],
    ["the-nvidia-engine", "محرّك-nvidia"],
    ["where-your-data-is", "مكان-بياناتك"],
    ["uninstall", "إلغاء-التثبيت"],
  ],
};

export function documentationAnchorPairs(lang: "en" | "ar", slug: string, ids: string[], twinIds: string[]) {
  const pairs = ids.filter(id => twinIds.includes(id)).map(id => id + ":" + id);
  for (const [en, ar] of translatedArticleAnchors[slug] ?? []) {
    const [from, to] = lang === "en" ? [en, ar] : [ar, en];
    if (ids.includes(from) && twinIds.includes(to)) pairs.push(from + ":" + to);
  }
  return pairs;
}

export function navigationAnchors(lang: "en" | "ar", path: string) {
  const shared = ["top", "main"];
  if (path === routes.home[lang]) return [...shared, ...homeAnchors];
  if (path === routes.start[lang]) return [...shared, ...startAnchors];
  if (path === routes.productsDesktop[lang]) return [...shared, ...productAnchors];
  if (path === routes.downloads[lang]) return [...shared, "requirements", "faq"];
  return shared;
}
