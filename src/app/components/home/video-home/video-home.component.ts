import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

// SERVICES
import { ApplicationService } from '../../../shared/services/application.service';

// COMPONENTS
import { VideoModalComponent } from '../../../shared/components/common/modal/video-modal/video-modal.component';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-video-home',
  standalone: false,
  templateUrl: './video-home.component.html',
  styleUrl: './video-home.component.scss'
})
export class VideoHomeComponent extends UnsubscriberService implements OnInit {

  videoUrl: string | null = null;
  videoImage = 'assets/images/others/1.jpg';

  constructor(private modal: NgbModal,
              private _applicationService: ApplicationService,
              private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit(): void {
    this.anotherSubscription = this._applicationService.getVideoInformation().subscribe({
      next: (videoInformation) => {
        if (videoInformation) {
          if (videoInformation.urlVideo) {
            this.videoUrl = videoInformation.urlVideo;
          }

          if (videoInformation.backgroundImage) {
            this.videoImage = videoInformation.backgroundImage;
          }
          this._cdr.detectChanges();
        }
      }
    });
  }

  openModal() {
      const modalRef = this.modal.open(VideoModalComponent, { centered: true, size: 'xl' });
      modalRef.componentInstance.videoUrl = this.videoUrl;
  }
}