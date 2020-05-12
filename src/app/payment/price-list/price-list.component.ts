import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-price-list',
  templateUrl: './price-list.component.html',
  styleUrls: ['./price-list.component.sass']
})
export class PriceListComponent implements OnInit {

  displayedColumns = [
    'pName',
    'charges',
    'tax',
    'disc',
    'total',
    'actions'
  ];
  dataSource: any | null;
  constructor() { }

  ngOnInit(): void {
    this.dataSource = null;
  }

  refresh() {
  }

  addNew(){
  }
}
