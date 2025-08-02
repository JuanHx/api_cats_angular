import { Component, Input, OnInit, OnChanges, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreedsService, Breed } from '../../../core/services/breeds.service';

@Component({
  selector: 'app-detail-breeds',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail-breeds.component.html',
  styleUrl: './detail-breeds.component.css'
})
export class DetailBreedsComponent implements OnInit, OnChanges {
  @Input() breedId: string = '';
  @Input() isOpen: boolean = false;
  @Output() modalClosed = new EventEmitter<void>();

  breed: Breed | null = null;
  loading = false;
  error: string | null = null;
  currentImageIndex = 0;

  constructor(private breedsService: BreedsService) {}

  ngOnInit(): void {
    if (this.breedId && this.isOpen) {
      this.loadBreedDetails();
    }
  }

  ngOnChanges(): void {
    if (this.breedId && this.isOpen) {
      this.loadBreedDetails();
    }
  }

  loadBreedDetails(): void {
    this.loading = true;
    this.error = null;
    this.currentImageIndex = 0;

    this.breedsService.getBreedById(this.breedId).subscribe({
      next: (breed: Breed) => {
        this.breed = breed;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading breed details:', error);
        this.error = 'Error al cargar los detalles de la raza.';
        this.loading = false;
      }
    });
  }

  nextImage(): void {
    if (this.breed?.images && this.breed.images.length > 0) {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.breed.images.length;
    }
  }

  previousImage(): void {
    if (this.breed?.images && this.breed.images.length > 0) {
      this.currentImageIndex = this.currentImageIndex === 0
        ? this.breed.images.length - 1
        : this.currentImageIndex - 1;
    }
  }

  goToImage(index: number): void {
    this.currentImageIndex = index;
  }

  onImageError(event: any): void {
    event.target.src = 'assets/sin-imagen.svg';
  }

  getWikipediaUrl(urlWiki: string): string {
    return urlWiki;
  }

  closeModal(): void {
    this.isOpen = false;
    this.breed = null;
    this.currentImageIndex = 0;
    this.modalClosed.emit();
  }
}
