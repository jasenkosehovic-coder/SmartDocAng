import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.sass']
})
export class DocumentsComponent implements OnInit {

  displayedColumns = [
    'name',
    'created',
    'createdBy',
    'modified',
    'modifiedBy',
    'actions'
  ];
  dataSource: any | null;

  constructor() { }

  ngOnInit(): void {
    this.dataSource = null;
  }

  refresh() {
    console.log("refresh");
  }

  addNew(){
    console.log("add");
  }

}
