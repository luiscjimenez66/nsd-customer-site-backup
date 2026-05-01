import { Injectable } from "@angular/core";
import { Color } from "../interface/color.interface";

@Injectable({
    providedIn: 'root',
})  
export class WebsiteConfigurationService {

    theme_default?: string;
    showCollections?: boolean;
    showRemnants?: boolean;
    showRemnantPrices?: boolean;
    showProducts?: boolean;
    showGallery?: boolean;
    showEdges?: boolean;
    useAreaHierarchy?: boolean;
    showArticles?: boolean;
    showProjects?: boolean;
    showVideo?: boolean;
    showTestimonial?: boolean;
    showProviders?: boolean;
    headerLogo?: string;
    headerLogoSize?: number;
    footerLogo?: string;
    footerLogoSize?: number;
    footerContent?: string;
    menuFontSize?: number;
    menuFontColor?: Color;
    priceListId?: number;
}