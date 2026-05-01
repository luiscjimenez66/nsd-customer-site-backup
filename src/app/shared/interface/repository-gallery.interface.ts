import { Area } from "./area.interface";
import { Backsplash } from "./backsplash.interface";
import { Color } from "./color.interface";
import { Edge } from "./edge.interface";
import { Product } from "./product.interface";
import { ProjectAreaBacksplash } from "./project-area-backsplash.interface";
import { ProjectAreaEdge } from "./project-area-edge.interface";
import { ProjectAreaProduct } from "./project-area-product.interface";

export interface RepositoryGallery {
    repositoryGalleryId: string;
    url: string;
    projectNumber: string;

    area?: Area;
    projectAreaProduct: ProjectAreaProduct;
    product?: Product;
    projectAreaEdge?: ProjectAreaEdge;
    edge?: Edge;
    projectAreaBacksplash?: ProjectAreaBacksplash;
    backsplash?: Backsplash;
    cabinetColor?: Color;
    floorColor?: Color;
}

export interface RepositoryGalleryForm {
    repositoryGalleryId: string;
    url: string;
    projectNumber: string;
    globalIndex: number;
    isImageVisible: boolean;

    area?: Area;
    projectAreaProduct: ProjectAreaProduct;
    product?: Product;
    projectAreaEdge?: ProjectAreaEdge;
    edge?: Edge;
    projectAreaBacksplash?: ProjectAreaBacksplash;
    backsplash?: Backsplash;
    cabinetColor?: Color;
    floorColor?: Color;
}