import { Component, Input, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { environment } from '../../../../../environments/environment';
import { ValidateService } from '../../../../shared/services/validate-service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { CustomerInformation } from '../../../../shared/interface/customer.interface';
import { ReCaptcha2Component } from 'ngx-captcha';

@Component({
  selector: 'app-contact-us-form',
  standalone: false,
  templateUrl: './contact-us-form.component.html',
  styleUrls: ['./contact-us-form.component.scss']
})
export class ContactUsFormComponent {

  IsFormProcessing = false;
  siteKey = environment.googleReCapchaKey;

  formCustomer: FormGroup = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    phoneNumber: new FormControl("", [Validators.required, Validators.maxLength(30)]),
    email: new FormControl("", [Validators.required, Validators.email]),
    address: new FormControl("", [Validators.required, Validators.maxLength(130)]),
    description: new FormControl(null, [Validators.maxLength(600)]),
    recaptcha: new FormControl('', [Validators.required]),
  });

  get validFullNameRequired() {

    const fullName = this.formCustomer.get("fullName");
    if (fullName) {
      return fullName.invalid && fullName.touched;
    }
    
    return false;
  }

  get validPhoneNumberNameRequired() {

    const phoneNumber = this.formCustomer.get("phoneNumber");
    if (phoneNumber) {
      return phoneNumber.invalid && phoneNumber.touched;
    }
    
    return false;
  }

  get validEmailNameRequired() {

    const email = this.formCustomer.get("email");
    if (email) {
      return email.invalid && email.touched;
    }
    
    return false;
  }

  get validAddressNameRequired() {

    const address = this.formCustomer.get("address");
    if (address) {
      return address.invalid && address.touched; 
    }
    
    return false;
  }

  @ViewChild('captchaElem') captchaRef!: ReCaptcha2Component;

  constructor(private _validateService: ValidateService,
              private _applicationService: ApplicationService) {
  }

  keyUpPhoneNumberAndEmail() {
    
    if ((this.formCustomer.value.phoneNumber && this.formCustomer.value.phoneNumber.length == 10) || (this.formCustomer.value.email && this.formCustomer.value.email.length > 0)) {
      
      this.formCustomer?.get('phoneNumber')?.clearValidators();
      this.formCustomer?.get('phoneNumber')?.updateValueAndValidity();


      this.formCustomer?.get('email')?.clearValidators();
      if (this.formCustomer.value.email) {
        this.formCustomer?.get('email')?.setValidators([Validators.required, Validators.email]);
      }
      this.formCustomer?.get('email')?.updateValueAndValidity();

    } else {
      this.formCustomer?.get('phoneNumber')?.setValidators([Validators.required, Validators.maxLength(30)]);
      this.formCustomer?.get('phoneNumber')?.updateValueAndValidity();


      this.formCustomer?.get('email')?.setValidators([Validators.required, Validators.email]);
      this.formCustomer?.get('email')?.updateValueAndValidity();
    }
  }

  saveCustomer() {

    if (!this._validateService.isValidForm(this.formCustomer)) {
      return;
    }

    this.IsFormProcessing = true;
    let customer: CustomerInformation = {
      fullName: this.formCustomer.value.fullName,
      email: this.formCustomer.value.email,
      phoneNumber: this.formCustomer.value.phoneNumber,
      address: this.formCustomer.value.address,
      description: this.formCustomer.value.description
    };

    this._applicationService.saveNewCustomer(customer).subscribe({
      next: () => {
        this.IsFormProcessing = false;

        this.formCustomer.patchValue({
          fullName: '',
          email: '',
          phoneNumber: '',
          address: '',
          description: ''
        });

        this.captchaRef.resetCaptcha();

        this.keyUpPhoneNumberAndEmail();

        alert('Your information was sent and we will contact you as soon as possible.');
      },
      error: (error) => {
        this.IsFormProcessing = false;
        alert(error.error.Message);
      }
    });

  }
}