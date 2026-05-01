import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// INTERFACES
import { Area } from '../interface/area.interface';
import { Edge } from '../interface/edge.interface';
import { Color } from '../interface/color.interface';
import { eCategories } from '../enum/eCategories.enum';
import { Product } from '../interface/product.interface';
import { Article } from '../interface/article.interface';
import { AreaTree } from '../interface/area-tree.interface';
import { Backsplash } from '../interface/backsplash.interface';
import { PaginationResult } from '../interface/pagination.interfaces';
import { CustomerInformation } from '../interface/customer.interface';
import { VideoInformation } from '../interface/video-information.interface';
import { MaterialInventory } from '../interface/material-Inventory.interface';
import { RepositoryGallery } from '../interface/repository-gallery.interface';
import { ExternalWebsitePicture } from '../interface/repository-file-interface';
import { SubCategory, SubCategoryCollection } from '../interface/sub-categories.interface';
import { CompanyInfo, ExternalConfigurationWebsite } from '../interface/company-info.interface';
import { MaterialLevel } from '../interface/material-level.interface';
import { Remnant } from '../interface/remnant.interface';

@Injectable({
    providedIn: 'root'
})
export class ApplicationService {

    isConfigurationLoaded = false;
    companyInfo: CompanyInfo;

    private get urlExternalClients() { return `${environment.apiUrl}/externalClients` }

    constructor(private _http: HttpClient) { }

    getInitialConfiguration(params: any) : Observable<ExternalConfigurationWebsite> {
        return this._http.get<ExternalConfigurationWebsite>(`${this.urlExternalClients}/getInitialConfiguration`, { params });
    }

    getBanners() : Observable<ExternalWebsitePicture[]> {
        return this._http.get<ExternalWebsitePicture[]>(`${this.urlExternalClients}/getBanners`);
    }

    getCompanyInfo() : Observable<CompanyInfo> {
        return this._http.get<CompanyInfo>(`${this.urlExternalClients}/getCompanyInfo`);
    }

    getSubCategories(categoryId: eCategories) : Observable<SubCategory[]> {
        return this._http.get<SubCategory[]>(`${this.urlExternalClients}/getSubCategories/${categoryId}`);
    }

    getCompositions() : Observable<SubCategory[]> {
        return this._http.get<SubCategory[]>(`${this.urlExternalClients}/getCompositions`);
    }

    getCompositionCollections() : Observable<SubCategoryCollection[]> {
        return this._http.get<SubCategoryCollection[]>(`${this.urlExternalClients}/getCompositionCollections`);
    }

    getVideoInformation() : Observable<VideoInformation> {
        return this._http.get<VideoInformation>(`${this.urlExternalClients}/getVideoInformation`);
    }

    getAreas() : Observable<Area[]> {
        return this._http.get<Area[]>(`${this.urlExternalClients}/getAreas`);
    }

    getMaterials(subCategoryId: number) : Observable<Product[]> {
        return this._http.get<Product[]>(`${this.urlExternalClients}/getMaterials/${subCategoryId}`);
    }

    getEdges() : Observable<Edge[]> {
        return this._http.get<Edge[]>(`${this.urlExternalClients}/getEdges`);
    }

    getEdgesWithPictures() : Observable<Edge[]> {
        return this._http.get<Edge[]>(`${this.urlExternalClients}/getEdgesWithPictures`);
    }

    getBacksplash() : Observable<Backsplash[]> {
        return this._http.get<Backsplash[]>(`${this.urlExternalClients}/getBacksplash`);
    }

    getColors() : Observable<Color[]> {
        return this._http.get<Color[]>(`${this.urlExternalClients}/getColors`);
    }

    getMaterialInventories(params: any): Observable<PaginationResult<MaterialInventory>> {
        return this._http.get<PaginationResult<MaterialInventory>>(`${this.urlExternalClients}/getMaterialInventories`, { params });
    }

    getProducts(params: any): Observable<PaginationResult<Product>> {
        return this._http.get<PaginationResult<Product>>(`${this.urlExternalClients}/getProducts`, { params });
    }

    getGallery(params: any): Observable<PaginationResult<RepositoryGallery>> {
        return this._http.get<PaginationResult<RepositoryGallery>>(`${this.urlExternalClients}/getGallery`, { params });
    }

    getArticle(externalWebsiteArticleId: number): Observable<Article> {
        return this._http.get<Article>(`${this.urlExternalClients}/getArticle/${externalWebsiteArticleId}`);
    }

    getArticles(): Observable<Article[]> {
        return this._http.get<Article[]>(`${this.urlExternalClients}/getArticles`);
    }
    
    getAreaHierarchies(): Observable<AreaTree[]> {
        return this._http.get<AreaTree[]>(`${this.urlExternalClients}/getAreaHierarchies`);
    }
    
    getMaterialLevels(): Observable<MaterialLevel[]> {
        return this._http.get<MaterialLevel[]>(`${this.urlExternalClients}/getMaterialLevels`);
    }

    getRemnantsGrid(params: any): Observable<PaginationResult<Remnant>> {
        return this._http.get<PaginationResult<Remnant>>(`${this.urlExternalClients}/getRemnantsGrid`, { params });
    }

    saveNewCustomer(customer: CustomerInformation) {
        return this._http.post(`${this.urlExternalClients}/saveNewCustomer`, customer);
    }
}