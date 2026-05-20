import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit, OnChanges {
  isInEditMode: boolean = false;

  @Input() editObj!: Itodo;

  @ViewChild('todoItem') todoItem!: ElementRef;
  @ViewChild('isCompleted') isCompleted!: ElementRef;

  @Output() emitNewTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitUpdatedObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['editObj'].currentValue) {
      this.isInEditMode = true;
      this.todoItem.nativeElement.value = this.editObj.todoItem;
      this.isCompleted.nativeElement.value = this.editObj.isCompleted;
    }
  }

  ngOnInit(): void {}

  onAddTodo() {
    let val1: string = this.todoItem.nativeElement.value;
    if (val1.length > 0) {
      let NEW_TODO: Itodo = {
        id: Date.now(),
        todoItem: this.todoItem.nativeElement.value,
        isCompleted:
          this.isCompleted.nativeElement.value === 'true' ? true : false,
      };
      this.emitNewTodo.emit(NEW_TODO);
      this.todoItem.nativeElement.value = '';
      this.isCompleted.nativeElement.value = true;
    }
  }

  onUpdatedTodo() {
    let val1: string = this.todoItem.nativeElement.value;
    if (val1.length > 0) {
      let UPDATED_OBJ: Itodo = {
        id: this.editObj.id,
        todoItem: this.todoItem.nativeElement.value,
        isCompleted:
          this.isCompleted.nativeElement.value === 'true' ? true : false,
      };

      console.log(UPDATED_OBJ);
      this.emitUpdatedObj.emit(UPDATED_OBJ);
      this.todoItem.nativeElement.value = '';
      this.isCompleted.nativeElement.value = true;
      this.isInEditMode = false;
    }
  }
}
