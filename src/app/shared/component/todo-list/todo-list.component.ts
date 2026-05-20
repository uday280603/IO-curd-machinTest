import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  @Input() getAllTodos!: Itodo[];

  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();
  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  constructor(private _matDialogBox: MatDialog) {}

  ngOnInit(): void {}

  onRemoveTodo(removeId: number) {
    let matConfig = new MatDialogConfig();
    matConfig.width = '400px';
    matConfig.disableClose = true;
    let matDialogRef = this._matDialogBox.open(GetConfirmComponent, matConfig);
    matDialogRef.afterClosed().subscribe((getConfirmation) => {
      if (getConfirmation === true) {
        this.emitRemoveId.emit(removeId);
      }
    });
  }

  onEditTodo(editObj: Itodo) {
    this.emitEditObj.emit(editObj);
  }

  trackByFun(index: number, item: Itodo) {
    return item.id;
  }
}
