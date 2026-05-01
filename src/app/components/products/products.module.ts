import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AgencyModule } from '../pages/agency/agency.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { GridCollectionPanelComponent } from './grid-collection-panel/grid-collection-panel.component';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { GridProductPanelComponent } from './grid-product-panel/grid-product-panel.component';
import { GridEdgePanelComponent } from './grid-edge-panel/grid-edge-panel.component';
import { GridRemnantPanelComponent } from './grid-remnant-panel/grid-remnant-panel.component';

@NgModule({
    declarations: [
        GridCollectionPanelComponent,
        GridProductPanelComponent,
        GridEdgePanelComponent,
        GridRemnantPanelComponent
    ],
    imports: [
        CommonModule,
        SharedModule,
        AgencyModule,
        FormsModule,
        ReactiveFormsModule,
        NgxDropzoneModule,
        InfiniteScrollDirective
    ],
    exports: [
        GridCollectionPanelComponent,
        GridProductPanelComponent,
        GridEdgePanelComponent,
        GridRemnantPanelComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProductsModule {
}
