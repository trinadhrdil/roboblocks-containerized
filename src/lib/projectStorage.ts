const KEY = "roboblocks_projects";

export const getProjects = (): any[] => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  return JSON.parse(raw);
};

export const saveProject = (project: any): void => {
  const all = getProjects();
  const index = all.findIndex((p) => p.id === project.id);

  if (index !== -1) {
    all[index] = project;
  } else {
    all.unshift(project);
  }

  localStorage.setItem(KEY, JSON.stringify(all));
};

export const deleteProject = (id: string): void => {
  const filtered = getProjects().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtered));
};

export const getProjectById = (id: string): any | null => {
  return getProjects().find((p) => p.id === id) ?? null;
};
