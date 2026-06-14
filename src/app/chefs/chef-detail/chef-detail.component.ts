import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-detail',
  templateUrl: './chef-detail.component.html',
  styleUrls: ['./chef-detail.component.css'],
})
export class ChefDetailComponent implements OnInit {
  chef$: Observable<Chef> = new Observable<Chef>();

  constructor(
    private route: ActivatedRoute,
    private chefsService: ChefsService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.chef$ = this.route.params.pipe(
      switchMap((params) => this.chefsService.getChefById(params['id'])),
    );
  }

  supprimer(id: string): void {
    if (confirm('Supprimer ce chef ?')) {
      this.chefsService.deleteChef(id).subscribe(() => {
        this.router.navigate(['/chefs']);
      });
    }
  }
}
