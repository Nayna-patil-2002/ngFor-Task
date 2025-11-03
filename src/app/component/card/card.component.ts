import { Component, OnInit } from '@angular/core';
import { aiArr, biologyArr, businessArr, cloudArr, educationArr, geographyArr, mathArr, psychologyArr, roboticsArr, techToolsArr } from 'src/app/const/card';
import { Iai, Iboilogy, Ibusiness, Icloude, Ieducation, Igeagrophy, Imath, Iphysology, Irobotic, Itech } from 'src/app/models/card';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
  ai:Array<Iai>=aiArr;
  math:Array<Imath>= mathArr;
  robotic:Array<Irobotic>=roboticsArr;
  business:Array<Ibusiness>=businessArr;
  geography:Array<Igeagrophy>=geographyArr;
  phychology:Array<Iphysology>=psychologyArr;
  biology:Array<Iboilogy>=biologyArr;
  techtool:Array<Itech>=techToolsArr;
  education:Array<Ieducation>=educationArr;
  cloude:Array<Icloude>=cloudArr
  constructor() { }

  ngOnInit(): void {
  }

}
