export interface ShiftDay {
  dayOfWeek: number;
  shiftHour: ShiftHour;
}

export interface ShiftHour {
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
}