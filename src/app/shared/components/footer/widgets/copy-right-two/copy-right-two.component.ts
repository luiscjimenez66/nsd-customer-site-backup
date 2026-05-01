import { Component } from '@angular/core';

@Component({
  selector: 'app-copy-right-two',
  templateUrl: './copy-right-two.component.html',
  styleUrls: ['./copy-right-two.component.scss']
})

export class CopyRightTwoComponent {

  currentDate: Number = 0;

  constructor() {
    const date = new Date();
    this.currentDate = date.getFullYear();
  }
}
