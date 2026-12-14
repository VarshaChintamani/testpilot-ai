
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List
from uuid import uuid4

router = APIRouter(
    prefix="/api/requirements",
    tags=["Requirements"]
)


class RequirementCreate(BaseModel):
    project_id: str
    title: str = Field(..., min_length=3, max_length=150)
    description: str = Field(..., min_length=5)
    priority: str = "Medium"
    status: str = "Draft"


class RequirementResponse(BaseModel):
    id: str
    project_id: str
    title: str
    description: str
    priority: str
    status: str


requirements: List[RequirementResponse] = []


@router.post("/", response_model=RequirementResponse, status_code=201)
def create_requirement(requirement: RequirementCreate):
    new_requirement = RequirementResponse(
        id=str(uuid4()),
        project_id=requirement.project_id,
        title=requirement.title,
        description=requirement.description,
        priority=requirement.priority,
        status=requirement.status,
    )

    requirements.append(new_requirement)
    return new_requirement


@router.get("/", response_model=List[RequirementResponse])
def get_requirements():
    return requirements


@router.get("/{requirement_id}", response_model=RequirementResponse)
def get_requirement(requirement_id: str):
    for requirement in requirements:
        if requirement.id == requirement_id:
            return requirement

    raise HTTPException(
        status_code=404,
        detail="Requirement not found"
    )
