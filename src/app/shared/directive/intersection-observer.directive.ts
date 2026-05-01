// intersection-observer.directive.ts
import { Directive, ElementRef, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { RepositoryGalleryForm } from '../interface/repository-gallery.interface';

@Directive({
  selector: '[appIntersectionObserver]'
})
export class IntersectionObserverDirective implements OnInit, OnDestroy {

  @Input() picture: RepositoryGalleryForm;
  @Output() visibilityChange = new EventEmitter<{ picture: any, isVisible: boolean }>();

  private observer: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const isVisible = entry.isIntersecting;
          this.visibilityChange.emit({ picture: this.picture, isVisible });
        });
      },
      {
        root: null, // Use viewport as the root
        rootMargin: '200px', // 200px buffer above/below viewport
        threshold: 0 // Trigger when any part of the element is visible
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}