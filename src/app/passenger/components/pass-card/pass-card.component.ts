import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from '../../model/passanger.model';
import { PassengerService } from '../../service/passenger.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DilogComponent } from '../dilog/dilog.component';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {

  @Output() emitChekArray: EventEmitter<boolean> = new EventEmitter<boolean>()

  @Input() passengerObj !: Ipassenger

  @ViewChild('fullName') fullNameControl!: ElementRef
  isInEditMode: boolean = false

  private _passsService = inject(PassengerService)
  constructor(private _matDilog: MatDialog,
    private _snackBarService: SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate() {
    let updatedObj: Ipassenger = {
      ...this.passengerObj,
      fullname: this.fullNameControl.nativeElement.value
    }

    // console.log(updatedObj);
    this._passsService.updatePassenger(updatedObj)
    this.isInEditMode = false
    this._snackBarService.onSuccessSnackBar(`Passenger with id ${this.passengerObj.id} is updated successfully.`)


  }

  onRemove() {

    let matConfig = new MatDialogConfig();
    matConfig.data = `Are you sure, You want to remove with name ${this.passengerObj.fullname}`
    matConfig.disableClose = true;
    matConfig.width = '400px';


    let matDilogRef = this._matDilog.open(DilogComponent, matConfig)

    matDilogRef.afterClosed()
      .subscribe(res => {
        if (res) {
          this._passsService.removePassenger(this.passengerObj.id)
          this.emitChekArray.emit(true)
          this._snackBarService.onSuccessSnackBar(`Passenger with id ${this.passengerObj.id} is removed successfully.`)
        }
      })

  }

}
