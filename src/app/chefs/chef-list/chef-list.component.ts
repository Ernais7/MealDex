import { Component, OnInit } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-list',
  templateUrl: './chef-list.component.html',
  styleUrls: ['./chef-list.component.css']
})
export class ChefListComponent implements OnInit {

  chefs$: Observable<Chef[]> = new Observable<Chef[]>();
  recherche = '';
  specialite = '';
  triAscendant = true;
  specialites$: Observable<string[]> = new Observable<string[]>();

  stats$: Observable<{ total: number; moyenne: number; plusExp: Chef | null }> = new Observable();

  constructor(private chefsService: ChefsService) { }

  ngOnInit(): void {
    this.chefs$ = this.chefsService.getChefs();
    this.specialites$ = this.chefsService.getSpecialities();
    this.stats$ = this.chefsService.getChefs().pipe(
      map(chefs => ({
        total: chefs.length,
        moyenne: chefs.length ? Math.round(chefs.reduce((s, c) => s + c.experienceYears, 0) / chefs.length) : 0,
        plusExp: chefs.length ? chefs.reduce((a, b) => a.experienceYears > b.experienceYears ? a : b) : null
      }))
    );
  }

  toggleTri(): void {
    this.triAscendant = !this.triAscendant;
  }
}