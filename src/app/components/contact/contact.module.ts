import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../shared/shared.module';
import { DownloadAppComponent } from './widgets/download-app/download-app.component';


@NgModule({
  declarations: [
    DownloadAppComponent
  ],
  imports: [
    CommonModule,
    SharedModule
  ],
})
export class ContactModule { }
