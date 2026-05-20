import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { todoData } from '../../const/todoData';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr !: Itodo[];
  editObjToPatch !: Itodo;

  constructor(private _snackBar : SnackBarService) { }

  ngOnInit(): void {
    this.todoArr = todoData;
  }

  getNewTodo(newTodo : Itodo){
    this.todoArr.unshift(newTodo)
    this._snackBar.openSnackBar(`New Todo with id ${newTodo.id} is Added Successfully..!`)
  }

  gertRemoveId(RemoveId : number){

    let GET_INDEX = this.todoArr.findIndex(t => t.id === RemoveId);
    this.todoArr.splice(GET_INDEX,1);
     this._snackBar.openSnackBar(` Todo with id ${RemoveId} is removed Successfully..!`)


  }
  getEditObj(editObj : Itodo){

    this.editObjToPatch=editObj;

  }
  getUpdatedObj(updatedObj : Itodo){
      let GET_INDEX = this.todoArr.findIndex(t => t.id === updatedObj.id);
      this.todoArr[GET_INDEX] = updatedObj;
       this._snackBar.openSnackBar(` Todo with id ${updatedObj.id} is Updated Successfully..!`)

  }

}
