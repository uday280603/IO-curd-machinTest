import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../../models/Istudent';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss'],
})
export class StudentTableComponent implements OnInit {
  @Input() getAllStudent!: Istudent[];
  @Output() emitRemovoId: EventEmitter<number> = new EventEmitter<number>();
  @Output() emitEditObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();

  constructor(private _matDialogBox: MatDialog) {}

  ngOnInit(): void {}

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    let MatdialogRef = this._matDialogBox.open(GetConfirmComponent, config);
    MatdialogRef.afterClosed().subscribe((getConfiramation) => {
      if (getConfiramation === true) {
        this.emitRemovoId.emit(removeId);
      }
    });
  }
  onEditStd(editObj: Istudent) {
    this.emitEditObj.emit(editObj);
  }
  trackByFun(index : number , item : Istudent){
    return  item.stdId;
  }
}
