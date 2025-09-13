import { Component, Inject, OnInit, AfterViewInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ImageCroppedEvent, LoadedImage } from 'ngx-image-cropper';
import { SpinnerService } from 'src/app/core/services/spinner.service';

@Component({
  selector: 'app-select-profile-pic',
  templateUrl: './select-profile-pic.component.html',
  styleUrls: ['./select-profile-pic.component.scss']
})
export class SelectProfilePicComponent implements OnInit, AfterViewInit {
  croppedImage: any = '';
  selectedImage: any = ''

  loading: boolean = true;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, 
  private matSnackBar: MatSnackBar, 
  public spinnerSvc: SpinnerService,
  private matDialogRef: MatDialogRef<SelectProfilePicComponent>) { 
  }

  ngOnInit(): void {
    
  }

  ngAfterViewInit(): void {
  }  

  imageCropped(event: ImageCroppedEvent) {
    this.selectedImage = event;
    this.croppedImage = event.base64;
  }

  loadImageFailed() {
    this.matSnackBar.open("Unable to load image. Allowed file types [png, gif, jpg] only.", 'OK', {duration: 3000});
  }

  cropperReady() {
    this.loading = false;
  }

  selectPhoto() {
    this.matDialogRef.close({select: true, data: this.selectedImage});
  }

}
