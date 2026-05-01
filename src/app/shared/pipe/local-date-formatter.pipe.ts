import { Pipe, PipeTransform } from '@angular/core';

import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

@Pipe({
  name: 'localDateFormatter'
})
export class LocalDateFormatterPipe implements PipeTransform {
  transform(date: Date, timezoneId: string, formatString: string = 'MM/dd/yyyy'): string {
    return format(toZonedTime(date, timezoneId), formatString);
  }
}