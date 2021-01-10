import { HttpErrorResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { StaffService } from '../../../staff.service';
@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.sass']
})
export class DeleteDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public staffService: StaffService
  ) {}
  onNoClick(): void {
    this.dialogRef.close(false);
  }
  confirmDelete(): void {
    
    this.dialogRef.close("error");
    this.staffService.deleteStaff(this.data.id).subscribe(
      data => {
        this.dialogRef.close(true);
      },
      ((error: HttpErrorResponse) => {
        this.dialogRef.close(error.message);
        console.log(error.name + ' ' + error.message);        
      }
    ));    
  }
}
