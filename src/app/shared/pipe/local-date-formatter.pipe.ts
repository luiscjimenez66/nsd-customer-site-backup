import { Pipe, PipeTransform } from '@angular/core';

import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

@Pipe({
  name: 'localDateFormatter',
  standalone: false
})
export class LocalDateFormatterPipe implements PipeTransform {
  transform(date: Date, timezoneId: string | undefined = 'America/New_York', formatString: string = 'MM/dd/yyyy'): string {
    return format(toZonedTime(date, timezoneId ?? 'America/New_York'), formatString);
  }
}