import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { authGuard } from '../core/guards/auth.guard';

import { ChefListComponent } from './chef-list/chef-list.component';
import { ChefDetailComponent } from './chef-detail/chef-detail.component';
import { ChefAddComponent } from './chef-add/chef-add.component';
import { ChefEditComponent } from './chef-edit/chef-edit.component';
import { ChefFormComponent } from './chef-form/chef-form.component';
import { TriExpPipe } from './pipes/tri-exp.pipe';
import { NiveauPipe } from './pipes/niveau.pipe';
import { FiltreChefsPipe } from './pipes/filtre-chefs.pipe';


const chefsRoutes: Routes = [
  { path: 'chefs', component: ChefListComponent },
  { path: 'chef/add', component: ChefAddComponent, canActivate: [authGuard] },
  { path: 'chef/:id/edit', component: ChefEditComponent, canActivate: [authGuard] },
  { path: 'chef/:id', component: ChefDetailComponent },
];

@NgModule({
  declarations: [
    ChefListComponent,
    ChefDetailComponent,
    ChefAddComponent,
    ChefEditComponent,
    ChefFormComponent,
    NiveauPipe,
    TriExpPipe,
    FiltreChefsPipe,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(chefsRoutes),
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class ChefsModule { }