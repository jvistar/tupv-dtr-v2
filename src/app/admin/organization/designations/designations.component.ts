import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { DesignationInterface } from 'src/app/core/interfaces/designation-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { DesignationService } from 'src/app/core/services/designation.service';
import { EditDesignationComponent } from './edit-designation/edit-designation.component';
import { NewDesignationComponent } from './new-designation/new-designation.component';

@Component({
  selector: 'app-designations',
  templateUrl: './designations.component.html',
  styleUrls: ['./designations.component.scss']
})
export class DesignationsComponent implements OnInit {
  displayedColumns: string[] = ['select', 'code', 'title', 'update'];
  designations: MatTableDataSource<DesignationInterface>;
  selection = new SelectionModel<DesignationInterface>(true, []);

  constructor(private designationSvc: DesignationService,
              private matSnackBar: MatSnackBar,
              private matDialog: MatDialog) { }

  ngOnInit(): void {
    this.getDesignations();
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.designations ? this.designations.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.designations.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: DesignationInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  getDesignations() {
    this.designationSvc.getDesignations()
    .subscribe((response: DesignationInterface[]) => {
      this.designations = new MatTableDataSource(response);
    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  newDesignation() {
    this.matDialog.open(NewDesignationComponent, {
      width: "650px"
    }).afterClosed().subscribe(() => {
      this.getDesignations();
      this.selection = new SelectionModel<DesignationInterface>(true, []);
    });
  }

  editDesignation() {
    const selectedDesignation = this.selection.selected;

    console.log(selectedDesignation);

    const data = {
      id: selectedDesignation[0].id,
      alias: selectedDesignation[0].alias,
      title: selectedDesignation[0].title
    };

    this.matDialog.open(EditDesignationComponent, {
      width: "650px",
      data: data
    }).afterClosed().subscribe(() => {
      this.getDesignations();
      this.selection = new SelectionModel<DesignationInterface>(true, []);
    });
  }

  deleteDesignations() {
    const confirm = this.matDialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirm Delete',
        message: 'Are you sure you want to delete this record? You cannot undo this action.',
        aButton: 'YES',
        nButton: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: boolean) => {
      if (response) {
        const selected = [] = this.selection.selected;
        let ids = [];

        selected.forEach((o, i, a) => {
          ids.push(o.id);
        });

        console.log(ids);

        this.designationSvc.deleteDesignations(ids)
          .subscribe((response: ServerResponse) => {
            if (response.ok) {
              this.matSnackBar.open('Position(s) was successfully deleted.', 'OK', {
                duration: 3000
              });

              this.getDesignations();
              this.selection = new SelectionModel<DesignationInterface>(true, []);
            }
          }, (error: HttpErrorResponse) => {
            console.log(error);
          });
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.designations.filter = filterValue.trim().toLowerCase();
  }

}
