import projects from "./projects.json";

export type ArchiveProject = (typeof projects.archive)[number];

export function projectPaths() {
  return projects.archive.map((project) => ({
    params: { project: project.slug },
    props: { project },
  }));
}
