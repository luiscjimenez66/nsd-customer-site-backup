import { Component } from '@angular/core';

// INTERFACES
import { ShiftDay } from '../../interface/shift.interface';

// SERVICES
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {

  shiftDays: ShiftDay[] = [];
  shiftBlocks: any[];

  constructor(private _applicationService: ApplicationService,
  ) {
    this.shiftDays = this._applicationService.companyInfo.mainBranchOffice?.shiftDays ?? [];
    this.shiftBlocks = this.getShiftDayBlocks(this.shiftDays)
  }

  get timezoneId() { return <string>this._applicationService.companyInfo.mainBranchOffice?.timezoneId;  }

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