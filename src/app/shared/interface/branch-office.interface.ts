import { Address } from "./address.interface";
import { ShiftDay } from "./shift.interface";

export interface BranchOffice {
    branchOfficeName: string;
    email: string;
    otherEmail: string;
    phoneNumber: string;
    phoneNumber2: string;
    other: string;
    webSite: string;
    urlLogo: string;
    pageReviews: string;
    facebook: string;
    video: string;
    instagram: string;

    timezoneId?: string;

    address?: Address;

    shiftDays?: ShiftDay[];
}