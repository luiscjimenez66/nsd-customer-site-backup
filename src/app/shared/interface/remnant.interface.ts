export interface Remnant {
    remnantId: number;
    subCategoryName: string;
    productName: string;
    thicknessName: string;
    finishName: string;
    barcode: string;
    location: string;
    remnantName: string;
    width: number;
    length: number;
    prices: number;
    salePrice: number;
    
    pictures: RemnantPicture[];
}

export interface RemnantPicture {
    title: string;
    url: string;
}