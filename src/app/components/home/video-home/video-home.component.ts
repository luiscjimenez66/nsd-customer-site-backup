import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

// SERVICES
import { ApplicationService } from '../../../shared/services/application.service';

// COMPONENTS
import { VideoModalComponent } from '../../../shared/components/common/modal/video-modal/video-modal.component';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-video-home',
 templateUrl: './video-home.component.html',
  styleUrl: './video-home.component.scss'
})
export class VideoHomeComponent extends UnsubscriberService {

  videoUrl: string | null = null;
  videoImage = 'assets/images/others/1.jpg';

  constructor(private modal: NgbModal,
              private _applicationService: ApplicationService
  ) {
    super();
    this.anotherSubscription = this._applicationService.getVideoInformation().subscribe({
      next: (videoInformation) => {
        if (videoInformation) {
          if (videoInformation.urlVideo) {
            this.videoUrl = videoInformation.urlVideo;
          }

          if (videoInformation.backgroundImage) {
            this.videoImage = videoInformation.backgroundImage;
          }
        }
      }
    });
  }

  openModal() {
      const modalRef = this.modal.open(VideoModalComponent, { centered: true, size: 'xl' });
      modalRef.componentInstance.videoUrl = this.videoUrl;
  }
}