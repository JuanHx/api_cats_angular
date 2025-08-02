import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Breed {
  id: string;
  name: string;
  description: string;
  temperament: string;
  origin: string;
  life_span: string;
  wikipedia_url: string;
  weight: {
    imperial: string;
    metric: string;
  };
  images?: Array<{
    id: string;
    url: string;
    width: number;
    height: number;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class BreedsService {
  private readonly API_URL = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  getBreeds(): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.API_URL}/breeds`);
  }

  getBreedById(id: string): Observable<Breed> {
    return this.http.get<Breed>(`${this.API_URL}/breeds/${id}`);
  }

  searchBreeds(query: string): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.API_URL}/breeds/search?q=${query}`);
  }
}
