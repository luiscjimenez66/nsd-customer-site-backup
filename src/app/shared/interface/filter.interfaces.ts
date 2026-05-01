export interface AdvanceFilter {
    areaIds?: number[] | null;
    subCategoryId?: number | null;
    productId?: number | null;
    materialLevelId?: number | null;
    edgeId?: number | null;
    backsplashId?: number | null;
    cabinetColorId?: number | null;
    floorColorId?: number | null;
    searchTerm?: string;
    minWidthValue?: number | null;
    minLengthValue?: number | null;
    startPrice?: number | null;
    endPrice?: number | null;
}