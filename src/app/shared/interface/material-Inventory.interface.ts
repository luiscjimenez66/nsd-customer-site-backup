export interface MaterialInventory {
    materialId: number;
    subCategoryName: string;
    productName: string;
    extraDescription: string;
    productDescription: string;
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