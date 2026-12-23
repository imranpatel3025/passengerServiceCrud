import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';



@Component({
  selector: 'app-dilog',
  templateUrl: './dilog.component.html',
  styleUrls: ['./dilog.component.scss'],

 
})
export class DilogComponent implements OnInit {


  msg!: string
  constructor(
    private _matDilogRef: MatDialogRef<DilogComponent>,
    @Inject(MAT_DIALOG_DATA) data : string

  ) { 

    this.msg = data
  }

  ngOnInit(): void {
  }

  onClose(flag: boolean){
    // console.log(flag);

    this._matDilogRef.close(flag) // mat dilog close and data emit both using close.
    
    
  }

}
