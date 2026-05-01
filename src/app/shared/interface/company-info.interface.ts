import { BranchOffice } from './branch-office.interface';
import { Color } from './color.interface';

export interface CompanyInfo {
    companyName: string;

    mainBranchOffice?: BranchOffice;
    
    branchOffices: BranchOffice[];
}

export interface ExternalConfigurationWebsite {
    apiKey: string;
    priceListId?: number;
    websiteColor: string;
    showCollections: boolean;
    showRemnants: boolean;
    showRemnantPrices: boolean;
    showGallery: boolean;
    showEdges: boolean;
    useAreaHierarchy: boolean;
    showArticles: boolean;
    headerLogo: string;
    headerLogoSize: number;
    footerLogo: string;
    footerLogoSize: number;
    favicon: string;
    footerContent: string;
    menuFontSize: number;

    menuFontColor?: Color;
    companyInformation?: CompanyInfo;
}