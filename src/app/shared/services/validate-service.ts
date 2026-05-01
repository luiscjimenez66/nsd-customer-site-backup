import { Injectable } from '@angular/core';
import { FormGroup, FormArray, FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidateService {

  constructor() { }

  isValidForm(form: FormGroup) {

    if(form.invalid) {
      
      Object.values( form.controls ).forEach( control => {
        if(control instanceof FormArray) {
          return Object.values( control.controls ).forEach(formGroup => {
            return Object.values( (<FormGroup>formGroup).controls ).forEach(control2 => {
              if (control2 instanceof FormControl) {
                control2.markAsTouched(); 
              } else {
                if (control2 instanceof FormArray) {
                  Object.values(control2.controls).forEach((formGroup2) => {
                    Object.values((<FormGroup>formGroup2).controls).forEach((control3) => {
                      control3.markAsTouched(); 
                    });
                  });
                }
              }
            });            
          });
        } else {
          if(control instanceof FormGroup) {
            return Object.values( control.controls ).forEach(control2 => {
              control2.markAsTouched();
            })
          } else {
            control.markAsTouched();
          }
        }
      });

      return false;
    }

    return true;
  }
}