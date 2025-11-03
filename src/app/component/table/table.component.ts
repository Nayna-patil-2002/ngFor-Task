import { Component, OnInit } from '@angular/core';
import { bookArr, courseArr, customerArr, empArr, movieArr, orderArr, productArr, studentArr, teacherArr, vehicleArr } from 'src/app/const/table';
import { Ibook, Icourse, Icustomer, Iemp, Imovie, Iorder, Iproduct, Istudent, Iteacher, Ivehicle } from 'src/app/models/table';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {
  employe:Array<Iemp>=empArr;
  student:Array<Istudent>=studentArr;
  product:Array<Iproduct>=productArr;
  course:Array<Icourse>=courseArr;
  book:Array<Ibook>=bookArr;
  customer:Array<Icustomer>=customerArr;
  order:Array<Iorder>=orderArr;
  movie:Array<Imovie>=movieArr;
  teacher:Array<Iteacher>=teacherArr;
  vehicle:Array<Ivehicle>=vehicleArr
  constructor() { }

  ngOnInit(): void {
  }

}
