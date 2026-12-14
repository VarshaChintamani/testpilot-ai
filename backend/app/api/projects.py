
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List
from uuid import uuid4

router = APIRouter(prefix="/api/projects", tags=["Projects"])


class ProjectCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    description: str = Field(default="", max_length=500)


class ProjectResponse(BaseModel):
    id: str
    name: str
    description: str


# Temporary in-memory storage
projects: List[ProjectResponse] = []


@router.post("/", response_model=ProjectResponse, status_code=201)
def create_project(project: ProjectCreate):
    new_project = ProjectResponse(
        id=str(uuid4()),
        name=project.name,
        description=project.description,
    )

    projects.append(new_project)
    return new_project


@router.get("/", response_model=List[ProjectResponse])
def get_projects():
    return projects


@router.get("/{project_id}", response_model=ProjectResponse)
def get_project(project_id: str):
    for project in projects:
        if project.id == project_id:
            return project

    raise HTTPException(status_code=404, detail="Project not found")
