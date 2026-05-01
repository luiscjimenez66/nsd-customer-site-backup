import { CommonModule, CurrencyPipe } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollingModule } from '@angular/cdk/scrolling';

import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { Layout } from './components/layouts/layout/layout';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { LocalDateFormatterPipe } from './pipe/local-date-formatter.pipe';
import { SafeUrlPipe } from './pipe/safe-url.pipe';
import { LoaderComponent } from './components/common/loader/loader.component';
import { FeatherIconsComponent } from './components/ui/feather-icons/feather-icons.component';
import { MenuComponent } from './components/menu/menu.component';
import { TitleComponent } from './components/ui/title/title.component';
import { PropertyBoxComponent } from './components/common/property-box/property-box.component';
import { PropertyBoxTwoComponent } from './components/common/property-box/property-box-two/property-box-two.component';
import { ImageSliderComponent } from './components/common/property-box/property-box-two/image-slider/image-slider.component';
import { PropertyBoxThreeComponent } from './components/common/property-box/property-box-three/property-box-three.component';
import { PropertyBoxOneComponent } from './components/common/property-box/property-box-one/property-box-one.component';
import { PropertyBoxFourComponent } from './components/common/property-box/property-box-four/property-box-four.component';
import { CommonPropertyBoxComponent } from './components/common/property-box/property-box-four/common-property-box/common-property-box.component';
import { CurrencySymbolPipe } from './pipe/currency-symbol.pipe';
import { VideoModalComponent } from './components/common/modal/video-modal/video-modal.component';
import { AdvanceFiltersComponent } from './components/common/advance-filters/advance-filters.component';
import { BreadcrumbComponent } from './components/ui/breadcrumb/breadcrumb.component';
import { GridFiltersComponent } from './components/common/grid-filters/grid-filters.component';
import { ClickOutsideDirective } from './directive/outside.directive';
import { AddressPipe } from './pipe/address.pipe';
import { ContactTwoComponent } from './components/footer/widgets/contact-two/contact-two.component';
import { UsefulLinksComponent } from './components/footer/widgets/useful-links/useful-links.component';
import { FeaturesComponent } from './components/footer/widgets/features/features.component';
import { MapComponent } from './components/footer/widgets/map/map.component';
import { CopyRightTwoComponent } from './components/footer/widgets/copy-right-two/copy-right-two.component';


@NgModule({
    declarations: [
        Layout,
        MenuComponent,
        HeaderComponent,
        FooterComponent,
        LoaderComponent,
        LocalDateFormatterPipe,
        SafeUrlPipe,
        FeatherIconsComponent,
        TitleComponent,
        PropertyBoxComponent,
        PropertyBoxTwoComponent,
        ImageSliderComponent,
        PropertyBoxThreeComponent,
        PropertyBoxOneComponent,
        PropertyBoxFourComponent,
        CommonPropertyBoxComponent,
        CurrencySymbolPipe,
        VideoModalComponent,
        AdvanceFiltersComponent,
        BreadcrumbComponent,
        GridFiltersComponent,
        ClickOutsideDirective,
        AddressPipe,
        ContactTwoComponent,
        UsefulLinksComponent,
        FeaturesComponent,
        MapComponent,
        CopyRightTwoComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        ScrollingModule,
        NgxMaskDirective,
        NgxMaskPipe,
        NgSelectModule,
        NgbModule
    ],
    exports: [
        CommonModule,
        ReactiveFormsModule,
        ScrollingModule,
        NgxMaskDirective,
        NgxMaskPipe,
        NgSelectModule,
        HeaderComponent,
        FooterComponent,
        LoaderComponent,
        LocalDateFormatterPipe,
        SafeUrlPipe,
        FeatherIconsComponent,
        TitleComponent,
        PropertyBoxComponent,
        CurrencySymbolPipe,
        VideoModalComponent,
        AdvanceFiltersComponent,
        BreadcrumbComponent,
        GridFiltersComponent,
        AddressPipe,
        ContactTwoComponent,
        UsefulLinksComponent,
        FeaturesComponent,
        MapComponent,
        CopyRightTwoComponent
    ],
    providers: [
        CurrencyPipe,
        NgxMaskPipe,
        LocalDateFormatterPipe,
        AddressPipe
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SharedModule {
  constructor() {
  }
}