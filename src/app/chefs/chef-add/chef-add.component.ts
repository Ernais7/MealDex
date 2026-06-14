import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-add',
  templateUrl: './chef-add.component.html',
  styleUrls: ['./chef-add.component.css']
})
export class ChefAddComponent {

  constructor(private chefsService: ChefsService, private router: Router) { }

  onSaved(chefData: any): void {
    this.chefsService.addChef(chefData).subscribe(() => {
      this.router.navigate(['/chefs']);
    });
  }

  onCanceled(): void {
    this.router.navigate(['/chefs']);
  }
}