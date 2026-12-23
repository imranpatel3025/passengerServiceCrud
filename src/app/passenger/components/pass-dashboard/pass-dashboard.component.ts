import { Component, Inject, Injectable, OnInit, Output } from '@angular/core';
import { PassengerService } from '../../service/passenger.service';
import { Ipassenger } from '../../model/passanger.model';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-pass-dashboard',
  templateUrl: './pass-dashboard.component.html',
  styleUrls: ['./pass-dashboard.component.scss']
})
export class PassDashboardComponent implements OnInit {


  passangerArr: Array<Ipassenger> = []
  checkArr: Array<Ipassenger> = []
  
  constructor(private passangerService: PassengerService) { }

  ngOnInit(): void {

    this.getPassangers()
    this.getCheksPass()
    // console.log(this.passangerArr);
    
  }

  getPassangers(){
     this.passangerArr = this.passangerService.fetchPassenger()
  }

  getCheksPass(){
    this.checkArr = this.passangerArr.filter(p => p.checkedIn)
  }
  
  getRemove(eve : boolean){
    this.getCheksPass()
  }

}
