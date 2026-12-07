import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from './producto.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent {
  // Categorías
  categories: string[] = [
    'Todas',
    'Urbanas',
    'Outdoor',
    'Running',
    'Life Style',
    'Sandalias',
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
  itemsPerPage: number = 20; // Ajusta cuántos productos mostrar por página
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

  // Datos de ejemplo (reemplaza luego con tu servicio HTTP)
  products: Producto[] = [
    {
      id: 1,
      code: 'TEN0042-J0107',
      brand: 'NEW ATHLETIC',
      title: 'Tennis Mastgrip Pro TEN0042-J0107 para Mujer',
      category: 'Urbanas',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '37 - 40',
      availableSizes: ['37', '38', '39', '40'],
      price: 165.0,
      oldPrice: 219.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=100_VzBU0i8zzoHAcGdo7wK2ugKqoz-_s&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=100_VzBU0i8zzoHAcGdo7wK2ugKqoz-_s&sz=w1600',
        'https://drive.google.com/thumbnail?id=1mIdjP_eY6G3Uih1yDKPbh1iL8WcuXLT1&sz=w1600',
        'https://drive.google.com/thumbnail?id=110-VAvJ9T7yalAjIHjL6CgPk2gwoUcWn&sz=w1600',
        'https://drive.google.com/thumbnail?id=1zJm3fD1ibl7y1kMXH6KOtsy2LZ8n84A6&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 2,
      code: 'TEN0042-J0226',
      brand: 'NEW ATHLETIC',
      title: 'Tennis Mastgrip Pro TEN0042-J0226 para Mujer',
      category: 'Urbanas',
      color: 'Negro',
      colorHex: '#000000ff',
      size: '38 - 40',
      availableSizes: ['38', '40'],
      price: 165.0,
      oldPrice: 219.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1IGMDBjkAKc94SMOxoC0f5H895hAFFIxc&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1IGMDBjkAKc94SMOxoC0f5H895hAFFIxc&sz=w1600',
        'https://drive.google.com/thumbnail?id=1tGw6MfqHs4iCOFoqRPoRjdADVSG05Kgn&sz=w1600',
        'https://drive.google.com/thumbnail?id=1NaYuznuw-eYLAEH6vJbVP0QSbq52PF84&sz=w1600',
        'https://drive.google.com/thumbnail?id=1baom47HxhyFVx1aRjOYCigKBKzkTAyA0&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 3,
      code: 'TEN0042-J2125',
      brand: 'NEW ATHLETIC',
      title: 'Tennis Mastgrip Pro TEN0042-J2125 para Mujer',
      category: 'Urbanas',
      color: 'Beige',
      colorHex: '#F5F5DC',
      size: '37 - 40',
      availableSizes: ['37', '38', '39', '40'],
      price: 165.0,
      oldPrice: 219.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1wsMc2OUiAkq7H3aHsdrMoc2pdVGZ1_oN&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1wsMc2OUiAkq7H3aHsdrMoc2pdVGZ1_oN&sz=w1600',
        'https://drive.google.com/thumbnail?id=12Ca-zjsGzwoZv2pLbPUWLMq9eXF_bgGH&sz=w1600',
        'https://drive.google.com/thumbnail?id=1aW9UrqAqDGMByExKp3CVUP7K1A5scuxj&sz=w1600',
        'https://drive.google.com/thumbnail?id=1QbcmP1vnK5de8cTOZqaFEuT6u8jIIPrt&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 4,
      code: 'RUN0208-J0403',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running LunaFlex RUN0208-J0403 para Mujer',
      category: 'Running',
      color: 'Gris',
      colorHex: '#808080ff',
      size: '37 - 39',
      availableSizes: ['37', '38', '39'],
      price: 139.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1f9WTsOsclcTsLvJJZXBkNLUEtNn6zGZu&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1f9WTsOsclcTsLvJJZXBkNLUEtNn6zGZu&sz=w1600',
        'https://drive.google.com/thumbnail?id=11Xs6Y7RWfOPb5LYQXsJ0u8mo8vTv9aZK&sz=w1600',
        'https://drive.google.com/thumbnail?id=112t0l6aY6tRAbjdzCTBvRPhSudb1DZwT&sz=w1600',
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 5,
      code: 'RUN0208-J2117',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running LunaFlex RUN0208-J2117 para Mujer',
      category: 'Running',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '37 - 39',
      availableSizes: ['38', '39'],
      price: 139.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1CIaG7u54Zlfu73QT-IMyeMIN-Tr6KXxt&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1CIaG7u54Zlfu73QT-IMyeMIN-Tr6KXxt&sz=w1600',
        'https://drive.google.com/thumbnail?id=1-98DIYljhBFZRnhvVjtv0GWfbgI-4U9w&sz=w1600',
        'https://drive.google.com/thumbnail?id=1wlHCuRVb3swZv-BckwMcPj30GIToNwUZ&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 6,
      code: 'RUN0203-J0114',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running Glayzer RX RUN0203-J0114 para Mujer',
      category: 'Running',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '36 - 39',
      availableSizes: ['36', '37', '38', '39'],
      price: 139.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1o59lR0NCumCDTBA2a2CcY4nDgMthnXgq&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1o59lR0NCumCDTBA2a2CcY4nDgMthnXgq&sz=w1600',
        'https://drive.google.com/thumbnail?id=16G-OTszOTGoLFa23XhWcT39OZ4CDFUJG&sz=w1600',
        'https://drive.google.com/thumbnail?id=1yR3i6rf0t7kfI7zD12bgzaDoH_cfQb-R&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 7,
      code: 'RUN0203-J2125',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running Glayzer RX RUN0203-J2125 para Mujer',
      category: 'Running',
      color: 'Beige',
      colorHex: '#f5f5dc',
      size: '37 - 39',
      availableSizes: ['37', '38', '39'],
      price: 139.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1AKGJXZ4GG98hTV0v795H9sStGR3otNM6&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1AKGJXZ4GG98hTV0v795H9sStGR3otNM6&sz=w1600',
        'https://drive.google.com/thumbnail?id=15NfTgWrkpoKt09tQq1W9P5WBxHH76STQ&sz=w1600',
        'https://drive.google.com/thumbnail?id=1xy2hBRNE6tFgOT-1JTjacGiwiyTY16fm&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 8,
      code: 'LIF0282-A0186',
      brand: 'NEW ATHLETIC',
      title: 'NEW ATHLETIC LIFE STYLE FLAAT LIF0282-A0186 Para Mujer',
      category: 'Life Style',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '37 - 40',
      availableSizes: ['37', '38', '39', '40'],
      price: 145.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1dnoL62F47EIxQ1qeoEzgJGZcswoXheRs&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1dnoL62F47EIxQ1qeoEzgJGZcswoXheRs&sz=w1600',
        'https://drive.google.com/thumbnail?id=1YuYZ2UM-TESGFAqnf_t6H0BxMVR3oFrJ&sz=w1600',
        'https://drive.google.com/thumbnail?id=16HAlKL9mn3mEemuXykM41V6VQOF0HMJZ&sz=w1600',
        'https://drive.google.com/thumbnail?id=1umzsl5kJue6MTWfEjlW4NfqT5PdCXySQ&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },
    {
      id: 9,
      code: 'TEN0044-J0145',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Tennis NeoGom TEN0044-J0145 para Mujer',
      category: 'Tenis',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '36 - 40',
      availableSizes: ['36', '37', '38', '39', '40'],
      price: 125.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=12z7IcrxEV2bJQTEIKm2gpZrXK4Ad7Ual&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=12z7IcrxEV2bJQTEIKm2gpZrXK4Ad7Ual&sz=w1600',
        'https://drive.google.com/thumbnail?id=1QBYom1DgTY4Wr5Bzk67ddFglT7F4GvX0&sz=w1600',
        'https://drive.google.com/thumbnail?id=1aSgU9kX-iRQUqSgCCuultNVW8eMz75mO&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },


    {
      id: 10,
      code: 'RUN0205-A0403',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running LunaFlex 205-0403 para Hombre',
      category: 'Running',
      color: 'Gris',
      colorHex: '#808080ff',
      size: '40 - 42',
      availableSizes: ['40', '41', '42'],
      price: 139.0,
      oldPrice: 199.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1mTvqDWzzp_lEeLEr8Rs0BMRfqEumlnyx&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1mTvqDWzzp_lEeLEr8Rs0BMRfqEumlnyx&sz=w1600',
        'https://drive.google.com/thumbnail?id=1CoNuHnfHVXmJv16CoqX3wp0duoWcJQox&sz=w1600',
        'https://drive.google.com/thumbnail?id=1Adi7fMahJZ7Nqf91dQkWZVGZEvGf_LCn&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 11,
      code: 'RUN0205-A2140',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Running LunaFlex RUN0205-A2140 para Hombre',
      category: 'Running',
      color: 'Beige',
      colorHex: '#f5f5dc',
      size: '42 - 44',
      availableSizes: ['42', '43', '44'],
      price: 139.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1shk-VvsSIDnxkDf--8QyOZjfINohf-Ps&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1shk-VvsSIDnxkDf--8QyOZjfINohf-Ps&sz=w1600',
        'https://drive.google.com/thumbnail?id=1xab87FwhTf7CZQuQxswcsSnjPk8UwHrR&sz=w1600',
        'https://drive.google.com/thumbnail?id=1Xk2mxAEllftg7Y0Xeh9uQJQm0q-ac7GA&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 12,
      code: '25106-F5',
      brand: 'Punto Original',
      title: 'Punto Original 25106-F5 para Mujer',
      category: 'Running',
      color: 'Blanco/Rosado/Negro',
      colorHex: '#ffffffff',
      size: '36 - 38',
      availableSizes: ['36', '37', '38'],
      price: 109.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1i-9R-ovdAmHEpYKp2uhNFaWwfXFwpzm8&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1i-9R-ovdAmHEpYKp2uhNFaWwfXFwpzm8&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 13,
      code: '25106-F6',
      brand: 'Punto Original',
      title: 'Punto Original 25106-F6 para Mujer',
      category: 'Running',
      color: 'Beige/Azul/Rosado',
      colorHex: '#f5f5dc',
      size: '36 - 38',
      availableSizes: ['36', '37', '38'],
      price: 109.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1vLOjRIYhrlJGBiMUbBB91iK5YsGnHZvl&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1vLOjRIYhrlJGBiMUbBB91iK5YsGnHZvl&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 14,
      code: '25209-F3',
      brand: 'Punto Original',
      title: 'Punto Original Running 25209-F3 para Mujer',
      category: 'Running',
      color: 'Blanco/Rosado',
      colorHex: '#ffffff',
      size: '37 - 38',
      availableSizes: ['37', '38'],
      price: 115.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1TUAadOvcF-jqxi0PBf-rNanDYFGrQTNl&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1TUAadOvcF-jqxi0PBf-rNanDYFGrQTNl&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 15,
      code: '25209-F8',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 25209-F8 para Mujer',
      category: 'Urbanas',
      color: 'Blanco/Rosado',
      colorHex: '#ffffff',
      size: '36 - 38',
      availableSizes: ['36', '37', '38'],
      price: 115.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1Ax81fZBGRy5Obg85aLYNRicKXTX19UlG&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1Ax81fZBGRy5Obg85aLYNRicKXTX19UlG&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 16,
      code: '25217-M6',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 25217-M6 para Hombre',
      category: 'Urbanas',
      color: 'Negro/Blanco',
      colorHex: '#000000ff',
      size: '38 - 40',
      availableSizes: ['38', '39', '40'],
      price: 125.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1--Iq_UP5ziCFbZuxQa6ZV5igLrnI4HN2&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1--Iq_UP5ziCFbZuxQa6ZV5igLrnI4HN2&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 17,
      code: '25222-F5',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 25222-F5 para Mujer',
      category: 'Urbanas',
      color: 'Blanco/Púrpura',
      colorHex: '#ffffff',
      size: '37 - 38',
      availableSizes: ['37', '38'],
      price: 119.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1bV4a1aLT7J3K8tom71Sio2yifaiRbnbO&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1bV4a1aLT7J3K8tom71Sio2yifaiRbnbO&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 18,
      code: '25401-F12',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 25401-F12 para Mujer',
      category: 'Urbanas',
      color: 'Gris/Púrpura',
      colorHex: '#808080ff',
      size: '36 - 38',
      availableSizes: ['36', '37', '38'],
      price: 119.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1M_yNdM0hOssXd1R9SX2j2B05QAmDjViF&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1M_yNdM0hOssXd1R9SX2j2B05QAmDjViF&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 19,
      code: '25419-F9',
      brand: 'Punto Original',
      title: 'Punto Original Running 25419-F9 para Mujer',
      category: 'Running',
      color: 'Blanco/Púrpura',
      colorHex: '#ffffff',
      size: '35 - 37',
      availableSizes: ['35', '36', '37'],
      price: 109.0,
      oldPrice: 163.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=11wZmJcq9xcU5rZkrWDMfgbLZi1EieMsU&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=11wZmJcq9xcU5rZkrWDMfgbLZi1EieMsU&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 20,
      code: '25423-F14',
      brand: 'Punto Original',
      title: 'Punto Original Running 25423-F14 para Mujer',
      category: 'Running',
      color: 'Blanco/Púrpura',
      colorHex: '#ffffff',
      size: '35 - 38',
      availableSizes: ['35', '36', '37', '38'],
      price: 109.0,
      oldPrice: 163.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1IzkHdcJrCNmyz1xsguI6fUh0nx8VIN5d&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1IzkHdcJrCNmyz1xsguI6fUh0nx8VIN5d&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 21,
      code: '26601-F4',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26601-F4 para Mujer',
      category: 'Urbanas',
      color: 'Beige',
      colorHex: '#f5f5dc',
      size: '36 - 37',
      availableSizes: ['36', '37'],
      price: 145.0,
      oldPrice: 169.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1RYLiMKRBaBHonaJLgJIaSWgcoa7rd9u4&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1RYLiMKRBaBHonaJLgJIaSWgcoa7rd9u4&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 22,
      code: '26601-F7',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26601-F7 para Mujer',
      category: 'Urbanas',
      color: 'Blanco',
      colorHex: '#ffffff',
      size: '35 - 37',
      availableSizes: ['35', '37'],
      price: 145.0,
      oldPrice: 169.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1aYEw_PxvbW1MOCtRtdETJ_YIgliBkx24&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1aYEw_PxvbW1MOCtRtdETJ_YIgliBkx24&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 23,
      code: '26602-F6',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26601-F7 para Mujer',
      category: 'Urbanas',
      color: 'Blanco/Purpura/Rosado',
      colorHex: '#ffffff',
      size: '35 - 37',
      availableSizes: ['35', '36', '37'],
      price: 145.0,
      oldPrice: 169.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1rzUYzK1gnv63DWXEmVC_XZM7vI3j-CvU&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1rzUYzK1gnv63DWXEmVC_XZM7vI3j-CvU&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 24,
      code: '410F6',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 410F6 para Mujer',
      category: 'Outdoor',
      color: 'Negro',
      colorHex: '#000000',
      size: '36 - 40',
      availableSizes: ['36', '37', '38', '39'],
      price: 145.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1B5TrNE2OysM61emweUYBVeUHpIr_O2q_&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1B5TrNE2OysM61emweUYBVeUHpIr_O2q_&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 25,
      code: 'X25421-F13',
      brand: 'Punto Original',
      title: 'Punto Original Running X25421-F13 para Mujer',
      category: 'Running',
      color: 'Blanco/Púrpura',
      colorHex: '#ffffff',
      size: '36 - 38',
      availableSizes: ['36', '37', '38'],
      price: 119.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1MSdPuPeE5OVn70i8mXVPvZiehjDEvWpD&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1MSdPuPeE5OVn70i8mXVPvZiehjDEvWpD&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 26,
      code: 'X25421-F9',
      brand: 'Punto Original',
      title: 'Punto Original Running X25421-F9 para Mujer',
      category: 'Running',
      color: 'Blanco/Verde',
      colorHex: '#ffffff',
      size: '35 - 38',
      availableSizes: ['35', '36', '37', '38'],
      price: 119.0,
      oldPrice: 160.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1H7KaoiSu5VDrXG3Q97jNX9YIVdpOSc5R&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1H7KaoiSu5VDrXG3Q97jNX9YIVdpOSc5R&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 27,
      code: '25502-M4',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 25502-M4 para Hombre',
      category: 'Urbanas',
      color: 'Blanco/Gris',
      colorHex: '#ffffff',
      size: '38 - 40',
      availableSizes: ['38', '39', '40'],
      price: 140.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1QGx1ThWK2x3bUnKoE9FRA3MF4_-6dFJd&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1QGx1ThWK2x3bUnKoE9FRA3MF4_-6dFJd&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'
    },

    {
      id: 28,
      code: '26306-M4',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26306-M4 para Hombre',
      category: 'Urbanas',
      color: 'Gris/Rojo',
      colorHex: '#808080ff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1J-P6TrwM9YAmTdaiR5vCeTHSI8qTENwh&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1J-P6TrwM9YAmTdaiR5vCeTHSI8qTENwh&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 29,
      code: '26309-M1',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26309-M1 para Hombre',
      category: 'Urbanas',
      color: 'Blanco/Azul',
      colorHex: '#ffffff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1OTM-UjIDmbifNbjRk9Rrnv951veKHIA8&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1OTM-UjIDmbifNbjRk9Rrnv951veKHIA8&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 30,
      code: '26309-M5',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26309-M5 para Hombre',
      category: 'Urbanas',
      color: 'Negro/Blanco',
      colorHex: '#000000',
      size: '39 - 40',
      availableSizes: ['39', '40'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1CIWC-MmE16azykq70A_PiL7KnclW5q6T&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1CIWC-MmE16azykq70A_PiL7KnclW5q6T&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 31,
      code: '26309-M6',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26309-M6 para Hombre',
      category: 'Urbanas',
      color: 'Negro',
      colorHex: '#000000',
      size: '38 - 40',
      availableSizes: ['38', '40'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1J3_36G5GgIJJkC5KD0gbDg6k885bpTw4&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1J3_36G5GgIJJkC5KD0gbDg6k885bpTw4&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 32,
      code: '26310-M3',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26310-M3 para Hombre',
      category: 'Urbanas',
      color: 'Gris/Negro/Naranja',
      colorHex: '#808080ff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=190pW_jX4m67soyRuQvCwRvRqT5uuPwDP&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=190pW_jX4m67soyRuQvCwRvRqT5uuPwDP&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 33,
      code: '26310-M7',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas 26310-M7 para Hombre',
      category: 'Urbanas',
      color: 'Blanco/Azul/Naranja',
      colorHex: '#ffffff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 155.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1vi__3iJ81IxEA7dnbCQRZmeN4GUaQNE4&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1vi__3iJ81IxEA7dnbCQRZmeN4GUaQNE4&sz=w1600',
        'https://drive.google.com/thumbnail?id=1ytsLTYx-uABxi9-K6CKE5FuAl7RpJfjS&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 34,
      code: 'EM0056-M8',
      brand: 'Punto Original',
      title: 'Punto Original Running EM0056-M8 para Hombre',
      category: 'Running',
      color: 'Azul/Blanco',
      colorHex: '#ffffff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 119.0,
      oldPrice: 154.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1EqoPQY-8U2L0fMdihk0zEUJiZkSP7rKm&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1EqoPQY-8U2L0fMdihk0zEUJiZkSP7rKm&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior textil y sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 35,
      code: 'EM0071-M7',
      brand: 'Punto Original',
      title: 'Punto Original Running EM0071-M7 para Hombre',
      category: 'Running',
      color: 'Gris',
      colorHex: '#808080ff',
      size: '40 - 41',
      availableSizes: ['40', '41'],
      price: 125.0,
      oldPrice: 155.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1PbDCQJ81NOhd-8V08k7r2znhkAm-GXih&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1PbDCQJ81NOhd-8V08k7r2znhkAm-GXih&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 36,
      code: 'EM0072-M4',
      brand: 'Punto Original',
      title: 'Punto Original Outdoor EM0072-M4 para Hombre',
      category: 'Outdoor',
      color: 'Blanco/Azul',
      colorHex: '#ffffff',
      size: '38 - 41',
      availableSizes: ['38', '40', '41'],
      price: 125.0,
      oldPrice: 155.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1cdDBfB5QZzGeNxdeCFwRGId9SzyAE_1U&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1cdDBfB5QZzGeNxdeCFwRGId9SzyAE_1U&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 37,
      code: 'EM0082-M1',
      brand: 'Punto Original',
      title: 'Punto Original Running EM0082-M1 para Hombre',
      category: 'Running',
      color: 'L.Blanco/Negro/Azul',
      colorHex: '#ffffff',
      size: '38 - 41',
      availableSizes: ['38', '40', '41'],
      price: 119.0,
      oldPrice: 155.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1JZpSzp1WoEJO-m7hbKVa2r8uCJ8oTLW0&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1JZpSzp1WoEJO-m7hbKVa2r8uCJ8oTLW0&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 38,
      code: 'EM0082-M4',
      brand: 'Punto Original',
      title: 'Punto Original Running EM0082-M4 para Hombre',
      category: 'Running',
      color: 'L.Blanco/Negro/Azul',
      colorHex: '#ffffff',
      size: '39 - 41',
      availableSizes: ['39', '40', '41'],
      price: 119.0,
      oldPrice: 154.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1QL8kR3vsxXK-MN5fTxVz7Lf5kzb6tb_r&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1QL8kR3vsxXK-MN5fTxVz7Lf5kzb6tb_r&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 39,
      code: 'EM0083-M1',
      brand: 'Punto Original',
      title: 'Punto Original Running EM0083-M1 para Hombre',
      category: 'Running',
      color: 'Blanco/Negro',
      colorHex: '#ffffff',
      size: '39 - 41',
      availableSizes: ['38', '39', '40'],
      price: 109.0,
      oldPrice: 154.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1bcLtC4nBcp4zWAv8fMrIlokdJG1QgZyz&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1bcLtC4nBcp4zWAv8fMrIlokdJG1QgZyz&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 40,
      code: 'X24354-M9',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas X24354-M9 para Hombre',
      category: 'Urbanas',
      color: 'Blanco/Negro',
      colorHex: '#ffffff',
      size: '39 - 43',
      availableSizes: ['39', '40', '41', '43'],
      price: 145.0,
      oldPrice: 170.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1bv_M2bjgh3rw3lIkShV-d3uhCpph-nm8&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1bv_M2bjgh3rw3lIkShV-d3uhCpph-nm8&sz=w1600',
        'https://drive.google.com/thumbnail?id=1hXk814Wuvsr_74MCr3L4mDOKfITfESyx&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 41,
      code: '249M4',
      brand: 'I-RUN',
      title: 'I-RUN Running 249M4 para Hombre',
      category: 'Running',
      color: 'Negro/Blanco',
      colorHex: '#000000',
      size: '40 - 42',
      availableSizes: ['40', '41', '42'],
      price: 125.0,
      oldPrice: 179.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=16iiO_y7zb5VSueGGcpAFWtzhDI_TIZXB&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=16iiO_y7zb5VSueGGcpAFWtzhDI_TIZXB&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 42,
      code: '453M2',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 453M2 para Hombre',
      category: 'Outdoor',
      color: 'Negro',
      colorHex: '#000000',
      size: '41 - 44',
      availableSizes: ['41', '44'],
      price: 145.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=108nWhQVhp4NG7eT3Zr1H781cK_MpSC8K&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=108nWhQVhp4NG7eT3Zr1H781cK_MpSC8K&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 43,
      code: '600M2',
      brand: 'I-RUN',
      title: 'I-RUN Running 600M2 para Hombre',
      category: 'Running',
      color: 'Negro/Blanco',
      colorHex: '#000000',
      size: '40 - 41',
      availableSizes: ['40', '41'],
      price: 130.0,
      oldPrice: 179.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1kel48gbSFzWr8klRRNQL98zaGU_z8jQz&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1kel48gbSFzWr8klRRNQL98zaGU_z8jQz&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 44,
      code: '026N7',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 026N7 para Niño(a)',
      category: 'Niños',
      color: 'Púrpura/Gris',
      colorHex: '#000000',
      size: '31 - 36',
      availableSizes: ['31', '32', '33', '34', '35', '36'],
      price: 109.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1yXuZxP-GwYctaduVvu9DzWW8VmuQEz3d&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1yXuZxP-GwYctaduVvu9DzWW8VmuQEz3d&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 45,
      code: '313N2',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 313N2 para Niño(a)',
      category: 'Niños',
      color: 'Negro/Gris',
      colorHex: '#000000',
      size: '31 - 36',
      availableSizes: ['31', '32', '33', '34', '35', '36'],
      price: 109.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=14gpoh_1L0czDoxc_8vHM9R1mLRaUQQRU&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=14gpoh_1L0czDoxc_8vHM9R1mLRaUQQRU&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 46,
      code: '347N7',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 347N7 para Niño(a)',
      category: 'Niños',
      color: 'Azul/Gris',
      colorHex: '#000000',
      size: '30 - 35',
      availableSizes: ['30', '31', '32', '33', '34', '35'],
      price: 105.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1BNYc8MDyR6w-oKgrJ3EfO5W79IYWF1YQ&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1BNYc8MDyR6w-oKgrJ3EfO5W79IYWF1YQ&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 47,
      code: '425N9',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 425N9 para Niño(a)',
      category: 'Niños',
      color: 'Gris/Café',
      colorHex: '#808080ff',
      size: '31 - 36',
      availableSizes: ['31', '32', '33', '34', '35', '36'],
      price: 109.0,
      oldPrice: 155.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=11Q6-wOHEhY3PlhDePK4vMJpsngBGeTu-&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=11Q6-wOHEhY3PlhDePK4vMJpsngBGeTu-&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 48,
      code: '554N4',
      brand: 'I-RUN',
      title: 'I-RUN Urbanas 554N4 para Niño(a)',
      category: 'Niños',
      color: 'Negro/Blanco',
      colorHex: '#000000',
      size: '31 - 36',
      availableSizes: ['31', '32', '34', '35', '36'],
      price: 119.0,
      oldPrice: 155.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1LIHiJRSwThzBIHq15kLc6ovlznPQIcKf&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1LIHiJRSwThzBIHq15kLc6ovlznPQIcKf&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 49,
      code: '554N6',
      brand: 'I-RUN',
      title: 'I-RUN Urbanas 554N6 para Niño(a)',
      category: 'Niños',
      color: 'Crema/Gris',
      colorHex: '#000000',
      size: '31 - 36',
      availableSizes: ['31', '32', '33', '34', '35'],
      price: 109.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=10vR9hpHpq03QlEQGRbOVXGENfg9o8mvM&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=10vR9hpHpq03QlEQGRbOVXGENfg9o8mvM&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 50,
      code: '579N6',
      brand: 'I-RUN',
      title: 'I-RUN Running 579N6 para Niño(a)',
      category: 'Niños',
      color: 'Lila/Gris',
      colorHex: '#000000',
      size: '31 - 36',
      availableSizes: ['31', '32', '33', '34', '36'],
      price: 125.0,
      oldPrice: 169.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1mY1KVLUYEekKReMQJvde4LhqVrNlBfRb&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1mY1KVLUYEekKReMQJvde4LhqVrNlBfRb&sz=w1600',
        'https://drive.google.com/thumbnail?id=1UM6KLGfKJd4YgAxDR3qLS-KyCqeR-aBH&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 51,
      code: '25560-BF3',
      brand: 'Punto Original',
      title: 'Punto Original Urbanas con luces 25560-BF3 para Niño(a)',
      category: 'Niños',
      color: 'Blanco/Rosado',
      colorHex: '#ffffff',
      size: '26 - 29',
      availableSizes: ['26', '27', '28', '29'],
      price: 120.0,
      oldPrice: 159.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1ywH3aGCNYYHy7TPyuz76Cnbkb2OczNWG&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1ywH3aGCNYYHy7TPyuz76Cnbkb2OczNWG&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 51,
      code: 'PV0171-BM1',
      brand: 'Velcan',
      title: 'Velcan Urbanas con luces PV0171-BM1 para Niño(a)',
      category: 'Niños',
      color: 'Negro/Blanco',
      colorHex: '#000000',
      size: '26 - 31',
      availableSizes: ['27', '28', '30', '31'],
      price: 125.0,
      oldPrice: 145.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1_HHRXW-G2-yZH5Yxtn09yk7d4o8D3wcj&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1_HHRXW-G2-yZH5Yxtn09yk7d4o8D3wcj&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia con luces, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 52,
      code: 'TEN0042-A0130',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Urbanas Mastgrip Pro TEN0042-A0130 para Hombre',
      category: 'Urbanas',
      color: 'Blanco/Negro',
      colorHex: '#ffffff',
      size: '41 - 44',
      availableSizes: ['41', '42', '43', '44'],
      price: 160.0,
      oldPrice: 219.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1lBDXRdTu_rEopzJf9gmrVnKqz7nhXLUZ&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1lBDXRdTu_rEopzJf9gmrVnKqz7nhXLUZ&sz=w1600',
        'https://drive.google.com/thumbnail?id=1dSlqtksHlKbgu1M9pq0z8NaDqRolHGKa&sz=w1600',
        'https://drive.google.com/thumbnail?id=1BN_dRJ8TDxOfOkaZ0AMEaIMvxRifuXFh&sz=w1600',
        'https://drive.google.com/thumbnail?id=14elAWR5kJzZrZZMuMzMOGASt23LsnsAA&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 53,
      code: 'TEN0042-A0130',
      brand: 'NEW ATHLETIC',
      title: 'New Athletic Urbanas Mastgrip Pro TEN0042-A0422 para Hombre',
      category: 'Urbanas',
      color: 'Gris',
      colorHex: '#808080ff',
      size: '41 - 43',
      availableSizes: ['41', '42', '43'],
      price: 160.0,
      oldPrice: 219.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1BG7AYXQg7JdmXBdvTA3jcfE-I_dgl17-&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1BG7AYXQg7JdmXBdvTA3jcfE-I_dgl17-&sz=w1600',
        'https://drive.google.com/thumbnail?id=13k5zJKCKCY3B2jskgtuLYb-asdiOF_DK&sz=w1600',
        'https://drive.google.com/thumbnail?id=1oW-lC31h4SB6aU_L_al0cf7z12GbxgAO&sz=w1600',
        'https://drive.google.com/thumbnail?id=1HCCM3EIorN9gnLYOzlx-Y6xRynCKwHZA&sz=w1600'
      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 54,
      code: '449M2',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 449M2 para Hombre',
      category: 'Outdoor',
      color: 'Negro/Gris',
      colorHex: '#000000',
      size: '41 - 43',
      availableSizes: ['41', '42', '43'],
      price: 139.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'hhttps://drive.google.com/thumbnail?id=1vmyRPRCO2mIv17bFuUcZdKk8CyzCdpiE&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1vmyRPRCO2mIv17bFuUcZdKk8CyzCdpiE&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

    {
      id: 55,
      code: '449M4',
      brand: 'I-RUN',
      title: 'I-RUN Outdoor 449M4 para Hombre',
      category: 'Outdoor',
      color: 'Marrón',
      colorHex: '#654321',
      size: '41 - 43',
      availableSizes: ['41', '42', '43'],
      price: 139.0,
      oldPrice: 189.0,
      get discount() {
        if (!this.oldPrice || this.oldPrice <= this.price) return null;
        const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        return `${percent}%`;
      },
      image: 'https://drive.google.com/thumbnail?id=1BiUazK9-rDyq8zVO2oNIUg7vIgM2e7d7&sz=w1600',
      images: [
        'https://drive.google.com/thumbnail?id=1BiUazK9-rDyq8zVO2oNIUg7vIgM2e7d7&sz=w1600',

      ],
      description: 'Brinda comodidad y estilo en cada paso con este calzado diseñado para acompañarte en tus actividades diarias con total seguridad.',
      details: 'Material exterior sintético de alta resistencia, plantilla acolchada y suela antideslizante.'

    },

  ];



  // Productos filtrados y ordenados
  get filteredProducts(): Producto[] {
    const term = this.searchTerm.trim().toLowerCase();

    const filtered = this.products.filter((item) => {
      const matchCategory =
        this.selectedCategory === 'Todas' || item.category === this.selectedCategory;
      const matchSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.code.toLowerCase().includes(term) ||
        item.brand.toLowerCase().includes(term) ||
        item.color.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term);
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
    document.body.style.overflow = 'hidden'; // Evita scroll en el fondo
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

