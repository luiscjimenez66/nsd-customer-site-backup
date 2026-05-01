import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { HomeComponent } from './home/home.component';
import { GalleryComponent } from './gallery/gallery.component';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { CollectionsComponent } from './collections/collections.component';
import { BlogDetailsNoSidebarComponent } from './blog-details-no-sidebar/blog-details-no-sidebar.component';
import { EdgesComponent } from './edges/edges.component';
import { RemnantsComponent } from './remnants/remnants.component';


const routes: Routes = [
  {
      path: 'collections',
      component: CollectionsComponent,
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'edges',
    component: EdgesComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'contact-us',
    component: ContactUsComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent
  },
  {
    path: 'unauthorized',
    component: UnauthorizedComponent
  },
  {
    path: 'blog-detail/:id',
    component: BlogDetailsNoSidebarComponent,
  },
  {
    path: 'remnants',
    component: RemnantsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GeneralPagesRoutingModule {}