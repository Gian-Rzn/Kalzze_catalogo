import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from './producto.model';
import { SupabaseService } from './supabase';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent implements OnInit {
  private supabaseService = inject(SupabaseService);
  private cdr = inject(ChangeDetectorRef);

  // Categorías
  categories: string[] = [
    'Todas',
    'Ofertas',
    'Urbanas',
    'Outdoor',
    'Running',
    'Life Style',
    'Niños'
  ];

  // Estado de filtros y paginación
  searchTerm: string = '';
  selectedCategory: string = 'Todas';
  sortBy: 'default' | 'price-asc' | 'price-desc' = 'default';
  maxPrice: number | null = null;
  onlyDiscount: boolean = false;
  showFilters: boolean = false;

  currentPage: number = 1;
  itemsPerPage: number = 20;
  cartCount: number = 0;

  // --- ESTADO DEL MODAL DE DETALLE ---
  selectedProduct: Producto | null = null;
  activeImageIndex: number = 0;
  selectedSize: string = '';
  quantity: number = 1;
  activeTab: 'descripcion' | 'detalles' = 'descripcion';

  // Estado del Zoom en la imagen
  isZoomed: boolean = false;
  zoomOrigin: string = 'center center';

  // Número de WhatsApp (sin + ni espacios)
  readonly whatsappNumber: string = '51983422227';

  // Productos cargados desde Supabase
  products: Producto[] = [];
  isLoading: boolean = true;

  async ngOnInit(): Promise<void> {
    this.isLoading = true;
    this.products = await this.supabaseService.getProductos();
    this.isLoading = false;
    this.cdr.detectChanges(); // <-- Fuerza a Angular a mostrar los productos al instante
  }

  // Productos filtrados y ordenados
  get filteredProducts(): Producto[] {
    const term = this.searchTerm.trim().toLowerCase();
    const selectedCat = this.selectedCategory.toLowerCase();

    const filtered = this.products.filter((item) => {
      // Verifica si alguna de las categorías del producto coincide con la seleccionada
      const matchCategory =
        this.selectedCategory === 'Todas' ||
        item.categories.some((cat) => cat.toLowerCase() === selectedCat);

      // También permite buscar por cualquiera de sus categorías en el buscador
      const matchSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.code.toLowerCase().includes(term) ||
        item.brand.toLowerCase().includes(term) ||
        item.color.toLowerCase().includes(term) ||
        item.categories.some((cat) => cat.toLowerCase().includes(term));

      const matchPrice = !this.maxPrice || item.price <= this.maxPrice;
      const matchDiscount = !this.onlyDiscount || Boolean(item.discount);

      return matchCategory && matchSearch && matchPrice && matchDiscount;
    });

    if (this.sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (this.sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }

  // Total de páginas
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredProducts.length / this.itemsPerPage));
  }

  // Arreglo de números de página [1, 2, 3...]
  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  // Productos visibles en la página actual
  get paginatedProducts(): Producto[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredProducts.slice(start, start + this.itemsPerPage);
  }

  // Acciones de filtrado y paginación
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1;
  }

  onFilterChange(): void {
    this.currentPage = 1;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'Todas';
    this.sortBy = 'default';
    this.maxPrice = null;
    this.onlyDiscount = false;
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  verDetalle(producto: Producto): void {
    this.selectedProduct = producto;
    this.activeImageIndex = 0;
    this.selectedSize = producto.availableSizes?.[0] || '';
    this.quantity = 1;
    this.activeTab = 'descripcion';
    this.isZoomed = false;
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.selectedProduct = null;
    this.isZoomed = false;
    document.body.style.overflow = 'auto';
  }

  get currentProductImages(): string[] {
    if (!this.selectedProduct) return [];
    return this.selectedProduct.images?.length
      ? this.selectedProduct.images
      : [this.selectedProduct.image];
  }

  selectImage(index: number): void {
    this.activeImageIndex = index;
    this.isZoomed = false;
  }

  prevImage(): void {
    const total = this.currentProductImages.length;
    this.activeImageIndex = (this.activeImageIndex - 1 + total) % total;
  }

  nextImage(): void {
    const total = this.currentProductImages.length;
    this.activeImageIndex = (this.activeImageIndex + 1) % total;
  }

  // Control del Zoom al mover el mouse sobre la imagen
  onZoomMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    this.zoomOrigin = `${x}% ${y}%`;
    this.isZoomed = true;
  }

  onZoomLeave(): void {
    this.isZoomed = false;
    this.zoomOrigin = 'center center';
  }

  changeQuantity(delta: number): void {
    const next = this.quantity + delta;
    if (next >= 1) this.quantity = next;
  }

  // Redirección a WhatsApp con el modelo, serie y talla
  comprarPorWhatsapp(): void {
    if (!this.selectedProduct) return;

    const p = this.selectedProduct;
    const mensaje =
      `Hola, quisiera más información sobre este producto:\n` +
      `• Modelo: ${p.title}\n` +
      `• Serie / Código: ${p.code}\n` +
      `• Marca: ${p.brand}\n` +
      `• Color: ${p.color}\n` +
      `• Talla: ${this.selectedSize || p.size}\n` +
      `• Cantidad: ${this.quantity}\n` +
      `• Precio: S/ ${p.price.toFixed(2)}`;

    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  }
}

