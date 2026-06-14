import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'niveau' })
export class NiveauPipe implements PipeTransform {
  transform(years: number): string {
    if (years < 3) return 'Débutant';
    if (years <= 10) return 'Confirmé';
    return 'Expert';
  }
}