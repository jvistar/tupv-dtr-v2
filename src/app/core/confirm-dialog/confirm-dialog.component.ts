import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConfirmDialogInterface } from '../interfaces/confirm-dialog-interface';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.scss']
})
export class ConfirmDialogComponent implements OnInit {
  title: string;
  message: string;
  aButton: string;
  nButton: string;

  constructor(private matDialogRef: MatDialogRef<ConfirmDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogInterface) { 
                
                this.title = data.title;
                this.message = data.message;
                this.nButton = data.nButton;
                this.aButton = data.aButton;
              }

  ngOnInit(): void {
  }

  aButtonClicked(response: boolean) {
    this.matDialogRef.close(response);
  }

  nButtonClicked(response: boolean) {
    this.matDialogRef.close(response);
  }

}
