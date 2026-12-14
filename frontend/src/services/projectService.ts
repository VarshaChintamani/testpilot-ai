import api from "./api";

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface CreateProjectData {
  name: string;
  description: string;
}

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get<Project[]>("/api/projects/");
  return response.data;
};

export const createProject = async (
  project: CreateProjectData
): Promise<Project> => {
  const response = await api.post<Project>("/api/projects/", project);
  return response.data;
};
