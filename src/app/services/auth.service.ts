import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { environment } from '../../enviroments/enviroment';

export type User = { 
    id: string; 
    name: string; 
    email: string; 
    role: string 
};

type LoginResponse = { token: string };

function decode<T=any>(token: string): T {
  return JSON.parse(atob(token.split('.')[1] || ''));
}

function isExpired(token: string): boolean {
  try {
    const { exp } = decode<any>(token);
    return !exp || Date.now() >= exp * 1000;
  } catch { return true; }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token = signal<string | null>(localStorage.getItem('token'));
  private _me    = signal<User | null>(null);

  isLoggedIn = computed(() => {
    const t = this._token();
    return !!t && !isExpired(t);
  });

  role = computed(() => {
    const t = this._token();
    if (!t) return null;
    const payload: any = decode(t);
    return payload?.role ?? null;
  });

  user = computed(() => this._me());               // {id, name, email, role}
  get token(){ return this._token(); }

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<LoginResponse>(`${environment.api.auth}/auth/login`, { email, password });
  }

  async afterLogin(token: string) {
    localStorage.setItem('token', token);
    this._token.set(token);

    // subject do token = id do usuário (como emitimos no backend)
    const { sub } = decode<any>(token);
    const me = await this.http.get<User>(`${environment.api.users}/users/${sub}`).toPromise();
    this._me.set(me || null);
  }

  logout(){
    localStorage.removeItem('token');
    this._token.set(null);
    this._me.set(null);
  }
}
