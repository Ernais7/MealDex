import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-edit',
  templateUrl: './chef-edit.component.html',
  styleUrls: ['./chef-edit.component.css']
})
export class ChefEditComponent implements OnInit {

  chef$: Observable<Chef> = new Observable<Chef>();

  constructor(
    private route: ActivatedRoute,
    private chefsService: ChefsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.chef$ = this.route.params.pipe(
      switchMap(params => this.chefsService.getChefById(params['id']))
    );
  }

  onSaved(chefData: any): void {
    this.route.params.pipe(
      switchMap(params => this.chefsService.editChef({ ...chefData, id: params['id'] }))
    ).subscribe(() => {
      this.router.navigate(['/chefs']);
    });
  }

  onCanceled(): void {
    this.router.navigate(['/chefs']);
  }
}