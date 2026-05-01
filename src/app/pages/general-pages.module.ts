import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralPagesRoutingModule } from './general-pages-routing.module';
import { SharedModule } from '../shared/shared.module';
import { ProductsComponent } from './products/products.component';
import { HomeComponent } from './home/home.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { HomeModule } from '../components/home/home.module';
import { GalleryComponent } from './gallery/gallery.component';
import { PagesModule } from '../components/pages/pages.module';
import { PortfolioModule } from '../components/pages/portfolio/portfolio.module';
import { ProductsModule } from '../components/products/products.module';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { ContactUsFormComponent } from './contact-us/components/contact-us-form/contact-us-form.component';
import { ContactDetailsComponent } from './contact-us/components/contact-details/contact-details.component';
import { CollectionsComponent } from './collections/collections.component';
import { NgxCaptchaModule } from 'ngx-captcha';
import { NgxMaskPipe } from 'ngx-mask';
import { BlogDetailsNoSidebarComponent } from './blog-details-no-sidebar/blog-details-no-sidebar.component';
import { IntersectionObserverDirective } from '../shared/directive/intersection-observer.directive';
import { EdgesComponent } from './edges/edges.component';
import { RemnantsComponent } from './remnants/remnants.component';

@NgModule({
    declarations: [
        ProductsComponent,
        CollectionsComponent,
        RemnantsComponent,
        EdgesComponent,
        HomeComponent,
        GalleryComponent,
        ContactUsComponent,
        ContactUsFormComponent,
        ContactDetailsComponent,
        BlogDetailsNoSidebarComponent,
        IntersectionObserverDirective
    ],
    imports: [
        CommonModule,
        NgxCaptchaModule,
        NgxMaskPipe,
        SharedModule,
        GeneralPagesRoutingModule,
        HomeModule,

        CarouselModule,
        PortfolioModule,
        PagesModule,
        ProductsModule,
        InfiniteScrollDirective
    ]
})
export class GeneralPagesModule {}