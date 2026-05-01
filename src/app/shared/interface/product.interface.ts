import { SubCategory } from './sub-categories.interface';
export interface Product {
    productId: number;
    productName: string;
    description: string;
    subCategoryName: string;
    
    subCategory?: SubCategory;

    pictures: ProductPicture[];
}

export interface ProductPicture {
    title: string;
    url: string;
}