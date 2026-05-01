import { Edge } from "./edge.interface";

export interface ProjectAreaEdge {
    projectAreaEdgeId: number;
    projectAreaId: number;
    edgeId?: number;
    edgeName: string;

    edge?: Edge;
}