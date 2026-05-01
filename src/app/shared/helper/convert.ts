import { Address } from '../interface/address.interface';

export function convertAddressToString(address: Address, addZipcode: boolean = true) {
    return `${ address.addressLine } ${ address.city } ${ address.state?.name ?? "" } ${ address.zipCode && addZipcode ? ` ${ address.zipCode }` : '' }`;
}

export function convertToNumber(value: string | number) : number {
    let numericValue = typeof value === "string" ? parseFloat(value) : value;
    return !isNaN(numericValue) ? numericValue : 0;
}