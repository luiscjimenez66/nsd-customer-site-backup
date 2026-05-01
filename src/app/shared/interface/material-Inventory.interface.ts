export interface MaterialInventory {
    materialId: number;
    subCategoryName: string;
    productName: string;
    productDescription: string;
    extraDescription?: string;
    thicknessName: string;
    finishName: string;
    blockNumber: string;
    location: string;
    width: number;
    length: number;
    
    pictures: MaterialInventoryPicture[];
}

export interface MaterialInventoryPicture {
    title: string;
    url: string;
}