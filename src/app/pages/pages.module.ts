import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { GalleryModule } from 'ng-gallery';
import { provideNgxMask } from 'ngx-mask';

import { PagesRoutingModule } from './pages-routing.module';
import { Home } from './home/home';
import { SharedModule } from '../shared/shared.module';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { InterceptorService } from '../shared/interceptors/interceptor.service';
import { HomeModule } from '../components/home/home.module';
import { ProductsComponent } from './products/products.component';
import { GalleryComponent } from './gallery/gallery.component';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { ContactUsFormComponent } from './contact-us/components/contact-us-form/contact-us-form.component';
import { ContactDetailsComponent } from './contact-us/components/contact-details/contact-details.component';
import { CollectionsComponent } from './collections/collections.component';
import { NgxCaptchaModule } from 'ngx-captcha';
import { BlogDetailsNoSidebarComponent } from './blog-details-no-sidebar/blog-details-no-sidebar.component';
import { EdgesComponent } from './edges/edges.component';
import { RemnantsComponent } from './remnants/remnants.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { AdvancedFilterProductComponent } from './products/components/advanced-filter-product/advanced-filter-product.component';
import { GridProductPanelComponent } from './products/components/grid-product-panel/grid-product-panel.component';
import { GridEdgePanelComponent } from './edges/components/grid-edge-panel/grid-edge-panel.component';
import { GridCollectionPanelComponent } from './collections/components/grid-collection-panel/grid-collection-panel.component';
import { AdvancedFilterRemnantsComponent } from './remnants/components/advanced-filter-remnants/advanced-filter-remnants.component';
import { GridRemnantPanelComponent } from './remnants/components/grid-remnant-panel/grid-remnant-panel.component';
import { AdvancedFilterEdgeComponent } from './edges/components/advanced-filter-edge/advanced-filter-edge.component';
import { FilterPanelSelectorComponent } from './gallery/filter-panel-selector/filter-panel-selector.component';

@NgModule({
    declarations: [
        Home,
        ProductsComponent,
        CollectionsComponent,
        RemnantsComponent,
        EdgesComponent,
        GalleryComponent,
        ContactUsComponent,
        ContactUsFormComponent,
        ContactDetailsComponent,
        BlogDetailsNoSidebarComponent,
        AdvancedFilterRemnantsComponent,
        AdvancedFilterProductComponent,
        GridProductPanelComponent,
        GridEdgePanelComponent,
        GridCollectionPanelComponent,
        GridRemnantPanelComponent,
        AdvancedFilterEdgeComponent,
        FilterPanelSelectorComponent
    ],
    imports: [
        CommonModule,
        NgxCaptchaModule,
        NgxMaskDirective,
        NgxMaskPipe,
        SharedModule,
        PagesRoutingModule,
        HomeModule,
        InfiniteScrollDirective,
        CarouselModule,
        GalleryModule
    ],
    providers: [
        provideHttpClient(withInterceptorsFromDi()),
        {
            provide: HTTP_INTERCEPTORS,
            useClass: InterceptorService,
            multi: true
        },
        provideNgxMask()
    ]
})
export class PagesModule {}