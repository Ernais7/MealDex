import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../../core/models/chef.model';

@Pipe({ name: 'filtreChefs' })
export class FiltreChefsPipe implements PipeTransform {
  transform(chefs: Chef[] | null, recherche: string, specialite: string): Chef[] {
    if (!chefs) return [];
    return chefs.filter(c => {
      const matchNom = c.fullName.toLowerCase().includes(recherche.toLowerCase());
      const matchSpec = !specialite || c.speciality === specialite;
      return matchNom && matchSpec;
    });
  }
}