import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BreedsService, Breed } from '../../core/services/breeds.service';
import { NavBarComponent } from '../../shared/components/navbar/nav-bar/nav-bar.component';
import { DetailBreedsComponent } from './detail-breeds/detail-breeds.component';

@Component({
  selector: 'app-cats',
  standalone: true,
  imports: [CommonModule, FormsModule, NavBarComponent, DetailBreedsComponent],
  templateUrl: './cats.component.html',
  styleUrl: './cats.component.css'
})
export class CatsComponent implements OnInit {
  breeds: Breed[] = [];
  filteredBreeds: Breed[] = [];
  searchTerm: string = '';
  searchSuggestions: Breed[] = [];
  showSuggestions: boolean = false;
  loading = false;
  error: string | null = null;

  // Modal properties
  selectedBreedId: string = '';
  isModalOpen: boolean = false;

  constructor(
    private authService: AuthService,
    private breedsService: BreedsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.loading = true;
    this.error = null;

    this.breedsService.getBreeds().subscribe({

      next: (breeds) => {
        console.log('Cargando razas de gatos...'),
        this.breeds = breeds;
        this.filteredBreeds = breeds;
        console.log('Breeds:', this.breeds);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading breeds:', error);
        this.error = 'Error al cargar las razas de gatos. Por favor, intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredBreeds = this.breeds;
      this.searchSuggestions = [];
      this.showSuggestions = false;
      return;
    }

    const searchLower = this.searchTerm.toLowerCase();

    // Filtrar razas que coincidan con el término de búsqueda
    this.filteredBreeds = this.breeds.filter(breed =>
      breed.name.toLowerCase().includes(searchLower) ||
      breed.origin?.toLowerCase().includes(searchLower) ||
      breed.description?.toLowerCase().includes(searchLower)
    );

    // Generar sugerencias (primeros 5 resultados)
    this.searchSuggestions = this.breeds
      .filter(breed => breed.name.toLowerCase().includes(searchLower))
      .slice(0, 5);

    this.showSuggestions = this.searchSuggestions.length > 0 && this.searchTerm.length > 0;
  }

  selectSuggestion(suggestion: Breed): void {
    this.searchTerm = suggestion.name;
    this.filteredBreeds = [suggestion];
    this.showSuggestions = false;
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredBreeds = this.breeds;
    this.searchSuggestions = [];
    this.showSuggestions = false;
  }

  openBreedDetails(breedId: string): void {
    this.selectedBreedId = breedId;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedBreedId = '';
  }

  onImageError(event: any): void {
    // Fallback a imagen local si la imagen no carga
    event.target.src = 'assets/sin-imagen.svg';
  }
}
