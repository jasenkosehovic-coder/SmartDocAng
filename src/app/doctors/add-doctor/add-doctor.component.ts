import { Title } from './../../model/title.model';
import { map } from 'rxjs/operators';
import { fromEvent, Observable } from 'rxjs';
import { Doctors } from './../doctors.model';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../shared/services/alert.service';
import { DoctorsService } from './../doctors.service';
import { Department } from './../../departments/department.model';
import { DepartmentService } from './../../departments/department.service';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-doctor',
  templateUrl: './add-doctor.component.html',
  styleUrls: ['./add-doctor.component.sass']
})
export class AddDoctorComponent implements OnInit {
  docForm: FormGroup;
  hide3 = true;
  agree3 = false;
  departments: Department[];
  titles: Title[];
  doctor: Doctors;
  imgSrc: Blob = null;
  maxSize: number = 1048576;

  constructor(private fb: FormBuilder,
    private departService: DepartmentService,
    private docService: DoctorsService,
    private alert: AlertService,
    private router: Router) {
    this.docForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(10)]],
      userName: ['', [Validators.required, Validators.minLength(4)]],
      gender: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      degree: [''],
      address: [''],
      departmentId: ['', [Validators.required]],
      titleId: ['', [Validators.required]],
      specialization: [''],
      email: ['', [Validators.required, Validators.email, Validators.minLength(5)]],
      birthday: [null],
      description: [''],
      image: [undefined],
      education: [''],
      experience: ['']
    });
  }

  ngOnInit(): void {

    setTimeout(() => {
      this.departService.getDepartments().subscribe((result: Department[]) => {
        this.departments = result;
      });
      this.departService.getTitles().subscribe((result: Title[]) => {
        this.titles = result;
      });
    });
  }

  onSubmit() {

    this.doctor = Object.assign({}, this.docForm.value);
    var base64Img = String(this.imgSrc);
    //base64Img = base64Img.split(',')[1];
    if(this.imgSrc)
      this.doctor.image = this.imgSrc.slice(base64Img.indexOf(',') + 1, base64Img.length);
    
    this.docService.addDoctors(this.doctor)
      .subscribe(
        data => {
          this.alert.showNotification(
            'snackbar-success',
            'Add Record Successfully...!!!',
            'bottom',
            'center'
          );
          this.router.navigate(['/doctors/allDoctors']);
        },
        ((error: HttpErrorResponse) => this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center')
        ));
  }

  readFile(file: File | Blob): Observable<any> {
    const reader = new FileReader();
    let loadend = fromEvent(reader, 'loadend').pipe(
      map((read: any) => {
        return read.target.result;
      })
    );
    reader.readAsDataURL(file);
    return loadend;
  }

  onFileChange(event) {
    if (event.image) {
      this.readFile(<File>event.image.files[0]).subscribe(res => {
        this.imgSrc = res;
        //this.docForm.get('image').patchValue( new FileInput([res]) );
      });
    } else
      this.imgSrc = null;
  }

  get ddDateField(): AbstractControl {
    return this.docForm.controls.birthday;
  }

}
