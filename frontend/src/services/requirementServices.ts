
import api from "./api";

export interface Requirement {
  id: string;
  project_id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
}

export interface CreateRequirementData {
  project_id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
}

export const getRequirements = async (): Promise<Requirement[]> => {
  const response = await api.get<Requirement[]>("/api/requirements/");
  return response.data;
};

export const createRequirement = async (
  requirement: CreateRequirementData
): Promise<Requirement> => {
  const response = await api.post<Requirement>(
    "/api/requirements/",
    requirement
  );
  return response.data;
};
