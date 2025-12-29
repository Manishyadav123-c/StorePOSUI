import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    standalone: true,
    imports: [CommonModule, 
        FormsModule,          // 🔥 REQUIRED FOR ngModel
        NgSelectModule],
})
export class LoginComponent {
    model: any = {};

    constructor(private http: HttpClient, private router: Router) { }

    login() {
        this.http.post<any>('http://localhost:5102/api/auth/login', this.model)
            .subscribe(res => {
                localStorage.setItem('token', res.token);
                this.router.navigate(['/dashboard']);
            });
    }
}
