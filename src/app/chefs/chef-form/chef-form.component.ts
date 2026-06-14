import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Chef } from '../../core/models/chef.model';
import { ChefsService } from '../chefs.service';
import { experienceValidator } from '../validators/experience.validator';

@Component({
  selector: 'app-chef-form',
  templateUrl: './chef-form.component.html',
  styleUrls: ['./chef-form.component.css']
})
export class ChefFormComponent implements OnChanges {
  @Input() chef: Chef | null = null;
  @Output() saved = new EventEmitter<any>();
  @Output() canceled = new EventEmitter<void>();

  specialites$: Observable<string[]>;

  form: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    photo: [''],
    speciality: ['', Validators.required],
    experienceYears: [0, [Validators.required, experienceValidator]],
    bio: [''],
    signatureDish: ['']
  });

  constructor(private fb: FormBuilder, private chefsService: ChefsService) {
    this.specialites$ = this.chefsService.getSpecialities();
  }

  ngOnChanges(): void {
    if (this.chef) {
      this.form.patchValue(this.chef);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.saved.emit(this.form.value);
    }
  }
}