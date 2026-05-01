import { Provider } from "@angular/core";
import { Finish } from "./finish.interface";
import { MaterialInventory } from "./material-Inventory.interface";
import { Product } from "./product.interface";
import { ProjectArea } from "./project-area.interface";
import { SubCategory } from "./sub-categories.interface";

export interface ProjectAreaProduct {
    projectAreaProductId: number;
    materialStone: string;
    blockNumber: string;
    extraDescription?: string;
      
    finish?: Finish;
    product?: Product;
    provider?: Provider;
    subCategory?: SubCategory;
    projectArea?: ProjectArea;
    materialInventory?: MaterialInventory;
}