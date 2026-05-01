import { Area } from "./area.interface";

export interface AreaTree {
    areaId: number;
    areaParentId?: number;

    area?: Area;
    areaParent?: Area;
}