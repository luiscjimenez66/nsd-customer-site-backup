import { Component, AfterViewInit, ChangeDetectorRef } from '@angular/core';

// INTERFACES
import { ShiftDay } from '../../interface/shift.interface';

// SERVICES
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements AfterViewInit {

  // Initialize all properties with stable default values
  shiftDays: ShiftDay[] = [];
  shiftBlocks: any[] = [];
  shouldShowBusinessHours: boolean = false;
  timezoneId: string = '';

  constructor(
    private _applicationService: ApplicationService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    // Initialize data after view is initialized to prevent ExpressionChangedAfterItHasBeenCheckedError
    // Use setTimeout to defer to next change detection cycle
    setTimeout(() => {
      this.initializeData();
      this._cdr.detectChanges();
    }, 0);
  }

  private initializeData(): void {
    const companyInfo = this._applicationService.companyInfo;

    if (companyInfo?.mainBranchOffice) {
      this.shiftDays = companyInfo.mainBranchOffice.shiftDays ?? [];
      this.shiftBlocks = this.getShiftDayBlocks(this.shiftDays);
      this.shouldShowBusinessHours = this.shiftBlocks.length > 0;
      this.timezoneId = companyInfo.mainBranchOffice.timezoneId || '';
    }
  }

  getShiftDayBlocks(shiftDays: ShiftDay[]): {
    startTime: Date;
    endTime: Date;
    dayRange: { min: number; max: number };
    days: number[];
  }[] {

    if (shiftDays && shiftDays.length > 0) {
      
      const blocksMap = new Map<string, { startTime: Date; endTime: Date; days: number[] }>();

      shiftDays.forEach(day => {
        const start = day.shiftHour.startTime;
        const end = day.shiftHour.endTime;
        const key = `${start}|${end}`;

        if (!blocksMap.has(key)) {
          blocksMap.set(key, {
            startTime: day.shiftHour.startTime,
            endTime: day.shiftHour.endTime,
            days: []
          });
        }

        blocksMap.get(key)!.days.push(day.dayOfWeek);
      });

      const result = Array.from(blocksMap.values()).map(block => ({
        startTime: block.startTime,
        endTime: block.endTime,
        dayRange: {
          min: Math.min(...block.days),
          max: Math.max(...block.days)
        },
        days: block.days.sort((a, b) => a - b)
      }));

      return result;
    } else {
      return []
    }
  }

  getDayRangeLabel(min: number, max: number): string {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return min == max ? days[min] : `${days[min]} - ${days[max]}`;
  }
}