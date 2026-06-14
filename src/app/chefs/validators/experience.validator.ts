import { AbstractControl, ValidationErrors } from '@angular/forms';

export function experienceValidator(control: AbstractControl): ValidationErrors | null {
  const val = control.value;
  if (val === null || val === undefined || val === '') return null;
  return val >= 0 && val <= 50 ? null : { experienceInvalide: true };
}