import { Pipe, PipeTransform } from '@angular/core';
import { Address } from '../interface/address.interface';

@Pipe({
  name: 'address',
  standalone: false
})
export class AddressPipe implements PipeTransform {
  transform(address: Address, addZipcode: boolean = true): string {
    return `${ address.addressLine } ${ address.city } ${ address.state?.name ?? "" } ${ address.zipCode && addZipcode ? ` ${ address.zipCode }` : '' }`;
  }
}