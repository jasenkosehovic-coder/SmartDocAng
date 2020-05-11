import { Component, OnInit } from '@angular/core';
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
    private router: Router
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
    
      const { username, language } = this.loginForm.value;

      // this.authService.login(username, password).subscribe(
      //   token => {
      //     if (!token) {
      //       return;
      //     }
      //     localStorage.setItem('currentUser', JSON.stringify({ username, token }));
      //     this.router.navigate(['']);
      //   },
      //   err => {
      //     this.alert.error('Invalid username or password');
      //   }
      // )
      localStorage.setItem('currentUser', username);
      localStorage.setItem('typeOfUser', 'Administrator');
      localStorage.setItem('language', language);
      this.router.navigate(['/dashboard/main']);
  }
}
