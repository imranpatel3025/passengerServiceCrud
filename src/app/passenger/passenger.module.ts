import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PassCardComponent } from './components/pass-card/pass-card.component';
import { PassCountComponent } from './components/pass-count/pass-count.component';
import { PassDashboardComponent } from './components/pass-dashboard/pass-dashboard.component';
import { MatCardModule } from '@angular/material/card'
import { MatButtonModule } from '@angular/material/button'
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { DilogComponent } from './components/dilog/dilog.component'



@NgModule({
  declarations: [
    PassDashboardComponent,
    PassCardComponent,
    PassCountComponent,
    DilogComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  exports:[PassDashboardComponent]
})
export class PassengerModule { }
