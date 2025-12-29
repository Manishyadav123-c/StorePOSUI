import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn:'root' })
export class AuthService{


  get token(): string | null {
    debugger
    return localStorage.getItem('token');
  }

  get role(): string | null {
    debugger
    if (!this.token) return null;
    const decoded: any = jwtDecode(this.token);
    return decoded['role'];
  }

  isAdmin(): boolean {
    debugger
    return this.role === 'Admin';
  }

  logout() {
    debugger
    localStorage.clear();
    location.href = '/login';
  }
}

