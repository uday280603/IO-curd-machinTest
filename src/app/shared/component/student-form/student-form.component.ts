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
import { Istudent } from '../../models/Istudent';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent implements OnInit, OnChanges {
  @Input() editObj!: Istudent;

  isInEditMode: boolean = false;
  @ViewChild('fname') fname!: ElementRef;
  @ViewChild('lname') lname!: ElementRef;
  @ViewChild('email') email!: ElementRef;
  @ViewChild('contact') contact!: ElementRef;
  @ViewChild('isActive') isActive!: ElementRef;

  @Output() emitnewStudentObj: EventEmitter<Istudent> =
    new EventEmitter<Istudent>();
  @Output() emitUpdatedObj: EventEmitter<Istudent> =
    new EventEmitter<Istudent>();

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['editObj'].currentValue) {
      this.isInEditMode = true;
      this.fname.nativeElement.value = this.editObj.fname;
      this.lname.nativeElement.value = this.editObj.lname;
      this.email.nativeElement.value = this.editObj.email;
      this.contact.nativeElement.value = this.editObj.contact;
      this.isActive.nativeElement.value = this.editObj.isActive;
    }
  }

  ngOnInit(): void {}

  onAddStudent() {
    let val1: string = this.fname.nativeElement.value;
    let val2: string = this.email.nativeElement.value;
    if (val1.length > 0 && val2.length > 0) {
      let NEW_STUDENT: Istudent = {
        stdId: Date.now(),
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isActive: this.isActive.nativeElement.value === 'true' ? true : false,
      };

      this.emitnewStudentObj.emit(NEW_STUDENT);
      this.fname.nativeElement.value = '';
      this.lname.nativeElement.value = '';
      this.email.nativeElement.value = '';
      this.contact.nativeElement.value = '';
      this.isActive.nativeElement.value = true;
    }
  }

  onUpdatedStd() {

let val1 : string = this.fname.nativeElement.value;
let val2 : string = this.lname.nativeElement.value;
let val3 : string = this.email.nativeElement.value;
let val4 : string = this.contact.nativeElement.value;
if(val1.length > 0 && val2.length > 0   && val3.length > 0  && val4.length > 0){
      
    let UPDATED_OBJ: Istudent = {
      stdId: this.editObj.stdId,
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      isActive: this.isActive.nativeElement.value === 'true' ? true : false,
    };
    this.emitUpdatedObj.emit(UPDATED_OBJ);
    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.contact.nativeElement.value = '';
    this.isActive.nativeElement.value = true;
    this.isInEditMode=false;

}

  }
}
