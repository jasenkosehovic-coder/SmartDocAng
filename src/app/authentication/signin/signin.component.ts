import { HttpErrorResponse } from '@angular/common/http';
import { ApiService } from './../../core/api.service';
import { AlertService } from './../../shared/services/alert.service';
import { SharedService } from './../../shared/services/shared.service';
import { AuthService } from './../../core/auth.service';
import { Component, OnInit, Input } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent implements OnInit {
  loginForm: FormGroup;
  submitted = false;
  returnUrl: string;
  hide = true;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private sharedService: SharedService,
    private alert: AlertService,
    private apiService: ApiService,
  ) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['',[Validators.required, Validators.minLength(4)]],
      password: ['',[Validators.required, Validators.minLength(4)]],
      language: ['BOS',[Validators.required]]
    });
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }
  get f() {
    return this.loginForm.controls;
  }
  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.loginForm.invalid)
      return;
    
      const { username, language, password } = this.loginForm.value;
      console.log("1: " + username);
      //this.apiService.post(`${environment.API_URL}/api/login`, this.loginForm.valid).subscribe(
      this.authService.login(username, password).subscribe(
        (res: any) => {
          if (!res) {
            return;
          }
          console.log("2: " + res.token);
          this.authService.setToken(res.token);
          this.sharedService.promijeniJezik(language);
          localStorage.setItem('language', language);
          this.authService.setSession(res);
          setTimeout(()=> {
            this.router.navigate(['/dashboard/main']);
            console.log("3: " + res.token);
          }, 1000);
        },
        (err: HttpErrorResponse) => {
          console.log("4: " + HttpErrorResponse);
          this.alert.showNotification('snackbar-danger','Invalid username or password!!!','top','center');
        }
      )
  }
}
