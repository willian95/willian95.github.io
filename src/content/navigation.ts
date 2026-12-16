export type Locale = "en" | "es";

export const navigation = {
  en: {
    skip: "Skip to content",
    label: "Main navigation",
    home: "/",
    work: "Work",
    about: "About",
    services: "Services",
    articles: "Articles",
    contact: "Contact",
    otherLanguage: "Español",
    backToTop: "Back to top",
    allProjects: "All projects",
    featured: "Selected work",
    archive: "More projects",
    aboutProject: "About the project",
    technologies: "Technologies",
    catalogDescription: "Software development portfolio.",
  },
  es: {
    skip: "Saltar al contenido",
    label: "Navegación principal",
    home: "/es/",
    work: "Proyectos",
    about: "Sobre mí",
    services: "Servicios",
    articles: "Publicaciones",
    contact: "Contacto",
    otherLanguage: "English",
    backToTop: "Volver arriba",
    allProjects: "Todos los proyectos",
    featured: "Proyectos destacados",
    archive: "Más proyectos",
    aboutProject: "Sobre el proyecto",
    technologies: "Tecnologías",
    catalogDescription: "Portafolio de desarrollo de software.",
  },
} satisfies Record<Locale, Record<string, string>>;

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}
