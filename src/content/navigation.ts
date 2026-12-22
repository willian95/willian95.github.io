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
    aboutProject: "About the project",
    technologies: "Technologies",
    catalogTitle: "Software Development Projects",
    catalogDescription: "Explore software projects by Willian Rodríguez, including corporate mobility platforms, clinical management systems, job portals and online learning.",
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
    aboutProject: "Sobre el proyecto",
    technologies: "Tecnologías",
    catalogTitle: "Proyectos de desarrollo de software",
    catalogDescription: "Explora los proyectos de software de Willian Rodríguez en movilidad corporativa, gestión clínica, portales de empleo y formación en línea.",
  },
} satisfies Record<Locale, Record<string, string>>;

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}
