import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { SliderHomeComponent } from './slider-home/slider-home.component';
import { RouterModule } from '@angular/router';
import { ColecctionsHomeComponent } from './colecctions-home/colecctions-home.component';
import { ProjectsHomeComponent } from './projects-home/projects-home.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { VideoHomeComponent } from './video-home/video-home.component';
import { BlogHomeComponent } from './blog-home/blog-home.component';

@NgModule({
  declarations: [
    SliderHomeComponent,
    ColecctionsHomeComponent,
    ProjectsHomeComponent,
    VideoHomeComponent,
    BlogHomeComponent
  ],
  imports: [
    CommonModule, 
    RouterModule,
    SharedModule,
    CarouselModule
  ],
  exports: [
    SliderHomeComponent,
    ColecctionsHomeComponent,
    ProjectsHomeComponent,
    VideoHomeComponent,
    BlogHomeComponent
  ]
})
export class HomeModule {}
