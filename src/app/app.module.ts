import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { PassengerModule } from './passenger/passenger.module';
import { PassDashboardComponent } from './passenger/components/pass-dashboard/pass-dashboard.component';
import{ MatDialogModule } from '@angular/material/dialog'



@NgModule({
  declarations: [
    AppComponent,   
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PassengerModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
