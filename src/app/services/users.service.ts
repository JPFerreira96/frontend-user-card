import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../enviroments/enviroment';
// import { environment } from '../../environments/environment';

export type User = { 
    id: string; 
    name: string; 
    email: string; 
    role: string 
};

@Injectable({ providedIn: 'root' })
export class UsersService {
    constructor(private http: HttpClient) { }
    list() {
        return this.http.get<User[]>(`${environment.api.users}/users`);
    }

    get(id: string) {
        return this.http.get<User>(`${environment.api.users}/users/${id}`);
    }
}
