import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../enviroments/enviroment';
import { Card } from '../types/Card';

@Injectable({ providedIn: 'root' })
export class CardsService {
  constructor(private http: HttpClient) {}
  listByUser(userId: string) {
    // ajuste a URL para o seu card-service (ex: /api/users/{id}/cards)
    return this.http.get<Card[]>(`${environment.api.cards}/users/${userId}/cards`);
  }
}
