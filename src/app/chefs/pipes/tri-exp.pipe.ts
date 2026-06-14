import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../../core/models/chef.model';

@Pipe({ name: 'triExp' })
export class TriExpPipe implements PipeTransform {
  transform(chefs: Chef[], ascendant: boolean): Chef[] {
    if (!chefs) return [];
    return [...chefs].sort((a, b) =>
      ascendant
        ? a.experienceYears - b.experienceYears
        : b.experienceYears - a.experienceYears
    );
  }
}