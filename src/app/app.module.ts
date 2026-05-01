import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { ToastrModule } from 'ngx-toastr';
import { NgxsModule } from '@ngxs/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';

import { AppComponent } from './app.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import {  wishlistState } from './shared/store/states/wishlist.state';
import { categoryState } from './shared/store/states/category.state';
import { compareState } from './shared/store/states/compare.state';
import { propertyState } from './shared/store/states/property-detail.state';
import { imageState } from './shared/store/states/property-images.state';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { provideNgxMask } from 'ngx-mask';
import { InterceptorService } from './shared/interceptors/interceptor.service';
import { SitemapComponent } from './pages/sitemap/sitemap.component';

import { NgSelectModule } from '@ng-select/ng-select';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

export function HttpLoaderFactory(http: HttpClient) {
   return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}


@NgModule({ 
    declarations: [
        AppComponent,
        SitemapComponent
    ],
    exports: [
    ],
    bootstrap: [
        AppComponent
    ], 
    imports: [
        NgSelectModule,
        ReactiveFormsModule,
        BrowserModule,
        BrowserAnimationsModule,
        HttpClientModule,
        AppRoutingModule,
        ToastrModule.forRoot(),
        CarouselModule,
        NgxsModule.forRoot([wishlistState, categoryState, compareState, imageState, propertyState]),
        NgxsReduxDevtoolsPluginModule.forRoot(),
        NgxsStoragePluginModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient],
            },
        }),
        NgbModule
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
export class AppModule {}