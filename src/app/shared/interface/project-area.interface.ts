import { Area } from "./area.interface";
import { Project } from "./project.interface";

export interface ProjectArea {
    projectAreaId: number;
    description: string;
  
    area: Area;
    project?: Project;  
}