import { environment } from './../../../environments/environment.prod';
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

      this.apiService.post(`${environment.API_URL}login`, this.loginForm.valid).subscribe(
        res => {
          if (!res) {
            return;
          }
          const token = res.jwtToken;
          this.authService.setToken(token);
          this.sharedService.promijeniJezik(language);
          //localStorage.setItem('currentUser', JSON.stringify({ username, token }));
          localStorage.setItem('currentUser', username);
          localStorage.setItem('typeOfUser', 'Administrator');
          localStorage.setItem('language', language);
          this.router.navigate(['/dashboard/main']);
        },
        err => {
          this.alert.showNotification('snackbar-danger','Invalid username or password!!!','top','center');
        }
      )
      localStorage.setItem('currentUser', username);
      localStorage.setItem('typeOfUser', 'Administrator');
      localStorage.setItem('language', language);
      this.router.navigate(['/dashboard/main']);
  }
}
