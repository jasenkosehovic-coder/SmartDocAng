import { DoctorsModule } from './../doctors.module';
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
      this.doctor = doc[0];
      console.log(doc[0]);
      this.docForm.patchValue(this.doctor);
      this.imgSrc = this.loadURL(this.doctor.slika);
    },
    (error: HttpErrorResponse) => {
        this.alert.showNotification(
          'snackbar-danger',
          error.name + '\n ' + error.message,
          'bottom',
          'center'
        );
    });
    this.departService.getDepartments().subscribe((result: Department[]) => {
      this.departments = result;
    });
  }

  onSubmit() {
    console.log('doctor before', this.doctor);
    console.log('Form Value', this.docForm.value);
    this.doctor = Object.assign({}, this.docForm.value);
    this.doctor.id = Number(this.idDoc);
    console.log('doctor after', this.doctor);
    var base64Img = String(this.imgSrc);
    //base64Img = base64Img.split(',')[1];
    if(this.imgSrc)
      this.doctor.slika = this.imgSrc.slice(base64Img.indexOf(',') + 1, base64Img.length);
    
    this.docService.updateDoctors(this.doctor)
      .subscribe(
        data => {
          this.alert.success("Doctor updated...", "Success")
          this.router.navigate(['/doctors/allDoctors']);
        },
        ((error: HttpErrorResponse) => this.alert.error(error.message + ' ' + error.name)
        ));
  }

  createContactForm(): FormGroup {
    return this.fb.group({
      imePrezime: ['', [Validators.required, Validators.minLength(10)]],
      korisnickoIme: ['', [Validators.required, Validators.minLength(5)]],
      pol: ['', [Validators.required]],
      telefon: ['', [Validators.required]],
      lozinka: ['', [Validators.required, Validators.minLength(6)]],
      diploma: [''],
      adresa: [''],
      odjel: ['', [Validators.required]],
      specijalizacija: [''],
      mail: ['', [Validators.required, Validators.email, Validators.minLength(5)]],
      rodjendan: [null],
      opis: [''],
      slika: [undefined],
      edukacija: [''],
      iskustvo: ['']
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
    if (event.slika) {
      this.readFile(<File>event.slika.files[0]).subscribe(res => {
        this.imgSrc = res;
        //this.docForm.get('slika').patchValue( new FileInput([res]) );
      });
    } else
      this.imgSrc = null;
  }

  get ddDateField(): AbstractControl {
    return this.docForm.controls.rodjendan;
  }

  loadURL(image: Blob): any{
    return "data:image/jpg;base64,"+image;
  }
}