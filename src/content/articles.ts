import type { MarkdownInstance } from "astro";
import { navigation, type Locale } from "./navigation";
import * as webEn from "./articles/en/how-web-pages-work.md";
import * as mobileEn from "./articles/en/mobile-website-check.md";
import * as planEn from "./articles/en/plan-your-website.md";
import * as webEs from "./articles/es/como-funciona-la-web.md";
import * as mobileEs from "./articles/es/probar-un-sitio-en-el-celular.md";
import * as planEs from "./articles/es/preparar-un-sitio-web.md";

type ArticleCopy = MarkdownInstance<{ slug: string; title: string; description: string }>;

interface Article {
  id: string;
  image: string;
  credit: { name: string; url: string };
  localized: Record<Locale, ArticleCopy>;
}

export const articles: Article[] = [
  {
    id: "how-web-pages-work",
    image: "/img/publications/web.webp",
    credit: {
      name: "Vitaly Gariev",
      url: "https://www.pexels.com/photo/top-view-of-person-working-on-laptop-at-desk-36764556/",
    },
    localized: { en: webEn, es: webEs },
  },
  {
    id: "mobile-website-check",
    image: "/img/publications/movil.webp",
    credit: {
      name: "Darlene Alderson",
      url: "https://www.pexels.com/photo/close-up-shot-of-a-person-using-a-cellphone-7971684/",
    },
    localized: { en: mobileEn, es: mobileEs },
  },
  {
    id: "plan-your-website",
    image: "/img/publications/planificar.webp",
    credit: {
      name: "George Milton",
      url: "https://www.pexels.com/photo/businesswoman-writing-thoughts-in-empty-notebook-near-laptop-and-coffee-7034449/",
    },
    localized: { en: planEn, es: planEs },
  },
];

const articleFolder = { en: "articles", es: "publicaciones" };

export function articleUrl(locale: Locale, article: Article) {
  return `${navigation[locale].home}${articleFolder[locale]}/${article.localized[locale].frontmatter.slug}/`;
}

export function articlePaths(locale: Locale) {
  return articles.map((article) => ({
    params: { article: article.localized[locale].frontmatter.slug },
    props: { article },
  }));
}

export type { Article };
