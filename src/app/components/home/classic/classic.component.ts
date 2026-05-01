import { Component } from '@angular/core';
import { happyClients, latestBlog, latestForRent } from '../../../shared/interface/property';
import { PropertyService } from '../../../shared/services/property.service';

@Component({
  selector: 'app-classic',
  templateUrl: './classic.component.html',
  styleUrls: ['./classic.component.scss'],
})
export class ClassicComponent {

  public themeLogo = 'assets/images/logo/4.png';
  public darkThemeLogo = 'assets/images/logo/9.png';
    public title = 'classic';
    public title2 = 'modern';

    public latestPropertyData: latestForRent[] = [];
    public latestForRentData: latestForRent[];

  public theme_default6 = '#f15c22';
  public theme_default7 = '#f58223';
    public testimonialData2: happyClients[] = [];
    public testimonialTitle2: string = 'image_content';
    public latestBlogData: latestBlog[] = [];
    public blogTitle = 'enterprise';
    public desc = 'Explore our curated collections: a symphony of style and sophistication.';

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    //document.documentElement.style.setProperty('--theme-default',this.theme_default6);
    //document.documentElement.style.setProperty('--theme-default6',this.theme_default6);
    //document.documentElement.style.setProperty('--theme-default7',this.theme_default7);

    this.propertyService.latestForRentData().subscribe((response) => {
      this.latestPropertyData = response.latestForRent.filter((item) =>
        item.type.includes(this.title)
      );
    });
      this.propertyService.latestForRentData().subscribe((response) => {
          this.latestForRentData = response.latestForRent.filter((item) =>
              item.type.includes(this.title2)
          );
      });
      //this.propertyService.peopleSayData().subscribe((response) => {
      //    this.testimonialData1 = response.peopleSay.filter((item) => item.type == this.testimonialTitle1);
      //});

      this.propertyService.happyClientsData().subscribe((response) => {
          this.testimonialData2 = response.clients.filter((item) => item.type.includes(this.testimonialTitle2));
          //this.testimonialData3 = response.clients.filter((item) => item.type == this.testimonialTitle3);
         //this.testimonialData4 = response.clients.filter((item) => item.type == this.testimonialTitle4);
      });
      this.propertyService.latestBlogData().subscribe((response) => {
          this.latestBlogData = response.latestBlog.filter((item) => item.type == this.blogTitle);
          //this.latestBlogData2 = response.latestBlog.filter((item) => item.type == this.blogTitle2);
      });
  }

  //ngOnDestroy(): void {
  //  document.documentElement.style.removeProperty('--theme-default6');
  //  document.documentElement.style.removeProperty('--theme-default6');
  //  document.documentElement.style.removeProperty('--theme-default7');
  //}
}
