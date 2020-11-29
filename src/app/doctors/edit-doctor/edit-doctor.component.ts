import { Title } from './../../model/title.model';
import { HttpErrorResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { fromEvent, Observable } from 'rxjs';
import { AlertService } from './../../shared/services/alert.service';
import { DoctorsService } from './../doctors.service';
import { DepartmentService } from './../../departments/department.service';
import { Department } from './../../departments/department.model';
import { Doctors } from './../doctors.model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-doctor',
  templateUrl: './edit-doctor.component.html',
  styleUrls: ['./edit-doctor.component.sass']
})
export class EditDoctorComponent implements OnInit {
  docForm: FormGroup;
  departments: Department[];
  titles: Title[];
  doctor: Doctors;
  idDoc: number;
  imgSrc: Blob = null;
  maxSize: number = 1048576;

  constructor(private fb: FormBuilder,
    private departService: DepartmentService,
    private docService: DoctorsService,
    private alert: AlertService,
    private router: Router,
    private route: ActivatedRoute) {

    this.route.params.subscribe(parm => this.idDoc = parm['id']);
    this.docForm = this.createContactForm();
  }

  ngOnInit(): void {

    this.docService.viewDoctor(this.idDoc).subscribe((doc: Doctors) => {
      this.doctor = doc;
      this.docForm.patchValue(this.doctor);
      this.imgSrc = this.loadURL(this.doctor.image);
    },
    (error: HttpErrorResponse) => {
        this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center');
    });
    this.departService.getDepartments().subscribe((result: Department[]) => {
      this.departments = result;
    });
    this.departService.getTitles().subscribe((result: Title[]) => {
      this.titles = result;
    });
  }

  onSubmit() {
    this.doctor = Object.assign({}, this.docForm.value);
    this.doctor.id = Number(this.idDoc);
    var base64Img = String(this.imgSrc);
    //base64Img = base64Img.split(',')[1];
    if(this.imgSrc)
      this.doctor.image = this.imgSrc.slice(base64Img.indexOf(',') + 1, base64Img.length);
    
    this.docService.updateDoctors(this.doctor)
      .subscribe(
        data => {
          this.alert.showNotification(
            'snackbar-success',
            'Edit Record Successfully...!!!',
            'bottom',
            'center'
          );
          this.router.navigate(['/doctors/allDoctors']);
        },
        ((error: HttpErrorResponse) => this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center')
        ));
  }

  createContactForm(): FormGroup {
    return this.fb.group({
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

  loadURL(image: Blob): any{
    return "data:image/jpg;base64,"+image;
  }
}