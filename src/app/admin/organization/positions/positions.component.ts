import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { PositionInterface } from 'src/app/core/interfaces/position-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { PositionService } from 'src/app/core/services/position.service';
import { EditPositionComponent } from './edit-position/edit-position.component';
import { NewPositionComponent } from './new-position/new-position.component';

@Component({
  selector: 'app-positions',
  templateUrl: './positions.component.html',
  styleUrls: ['./positions.component.scss']
})
export class PositionsComponent implements OnInit {
  displayedColumns: string[] = ['select', 'title', 'assoc', 'update'];
  positions: MatTableDataSource<PositionInterface>;
  selection = new SelectionModel<PositionInterface>(true, []);

  constructor(private positionSvc: PositionService,
              private matSnackBar: MatSnackBar,
              private matDialog: MatDialog) { }

  ngOnInit(): void {
    this.getPositions();
  }

  getPositions() {
    this.positionSvc.getPositions()
      .subscribe((response: PositionInterface[]) => {
        this.positions = new MatTableDataSource(response);
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.positions ? this.positions.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.positions.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  addNewPosition() {
    this.matDialog.open(NewPositionComponent, {
      width: "450px",
    }).afterClosed().subscribe((response: boolean) => {
      if (response) {
        this.matSnackBar.open('New position was successfully saved.', null, {
          duration: 3000
        });

        this.getPositions();
      }

      this.selection = new SelectionModel<PositionInterface>(true, []);
    });
  }

  editPositions() {
    const selectedPosition = this.selection.selected;

    const data = {
      id: selectedPosition[0].id,
      title: selectedPosition[0].title,
      assoc: selectedPosition[0].assoc,
    };

    this.matDialog.open(EditPositionComponent, {
      width: "350px",
      data: data
    }).afterClosed().subscribe(() => {
      this.getPositions();
      this.selection = new SelectionModel<PositionInterface>(true, []);
    });
  }

  deletePosition() {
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

        this.positionSvc.deletePositions(ids)
          .subscribe((response: ServerResponse) => {
            if (response.ok) {
              this.matSnackBar.open('Position(s) was successfully deleted.', '', {
                duration: 3000
              });

              this.getPositions();
              this.selection = new SelectionModel<PositionInterface>(true, []);
            }
          }, (error: HttpErrorResponse) => {
            console.log(error);
          });
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.positions.filter = filterValue.trim().toLowerCase();
  }

}
