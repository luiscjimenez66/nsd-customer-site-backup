export interface Remnant {
    remnantId: number;
    subCategoryName: string;
    productName: string;
    remnantName?: string;
    thicknessName: string;
    finishName: string;
    barcode: string;
    location: string;
    width: number;
    length: number;
    salePrice: number;
    
    pictures: RemnantPicture[];
}

export interface RemnantPicture {
    title: string;
    url: string;
}