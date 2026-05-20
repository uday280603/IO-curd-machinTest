import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/Istudent';
import { studentData } from '../../const/studentData';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss'],
})
export class StudentDashboardComponent implements OnInit {
  studentArr!: Istudent[];
  editObjToPatch!: Istudent;

  constructor(private _snackBar: SnackBarService) {}

  ngOnInit(): void {
    this.studentArr = studentData;
  }

  newStudent(newObj: Istudent) {
    this.studentArr.unshift(newObj);
    this._snackBar.openSnackBar(
      `New Student with id ${newObj.stdId} is Added SuccessFully..!`,
    );
  }
  getRemoveId(removeId: number) {
    let GET_INDEX = this.studentArr.findIndex((s) => s.stdId === removeId);
    this.studentArr.splice(GET_INDEX, 1);
    this._snackBar.openSnackBar(
      ` Student with id ${removeId} is removed SuccessFully..!`,
    );
  }

  getEmitObj(editObj: Istudent) {
    this.editObjToPatch = editObj;
  }
  getUpdatedObj(updatedObj: Istudent) {
    let GET_INDEX = this.studentArr.findIndex(
      (s) => s.stdId === updatedObj.stdId,
    );
    this.studentArr[GET_INDEX] = updatedObj;
    this._snackBar.openSnackBar(
      ` Student with id ${updatedObj.stdId} is updated SuccessFully..!`,
    );
  }
}
