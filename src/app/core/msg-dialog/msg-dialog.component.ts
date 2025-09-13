import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MsgDialog } from '../interfaces/msg-dialog';
@Component({
  selector: 'app-msg-dialog',
  templateUrl: './msg-dialog.component.html',
  styleUrls: ['./msg-dialog.component.scss']
})
export class MsgDialogComponent implements OnInit {
  title: string;
  message: string;
  showBtn: boolean = true;

  constructor(private dialogRef: MatDialogRef<MsgDialogComponent>,
              @Inject(MAT_DIALOG_DATA) private data: MsgDialog) { 
                this.title = data.title;
                this.message = data.message;
                this.showBtn = data.showBtn;
              }

  ngOnInit(): void {
  }

}
