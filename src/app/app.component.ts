import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdminNavComponent } from "./includes/admin-nav/admin-nav.component";
import { AdminSideNavComponent } from "./includes/admin-side-nav/admin-side-nav.component";
import { AdminFooterComponent } from "./includes/admin-footer/admin-footer.component";
import { SpinnerComponent } from './includes/spinner/spinner.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AdminNavComponent, AdminSideNavComponent, AdminFooterComponent,SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'yantra-admin';

  constructor(protected router: Router){

  }
}
