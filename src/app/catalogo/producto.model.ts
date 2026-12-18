export interface Producto {
    id: number;
    code: string;              // Ej: "262528-131Q4" o "X24354-M9"
    brand: string;
    title: string;
    categories: string[];      // Antes era category: string 'Urbanas' | 'Outdoor' | 'Running' | 'Life Style' | 'Sandalias' | 'Tenis' | 'Niños';
    color: string;
    colorHex: string;
    size: string;              // Rango para la tarjeta, ej: "38 - 43"
    availableSizes: string[];  // Tallas para el modal, ej: ["38", "39", "40", "41", "42", "43"]
    price: number;
    oldPrice?: number | null;
    discount?: string | null;
    image: string;             // Imagen principal de la tarjeta
    images?: string[];         // Fotos adicionales para el modal
    description: string;       // Breve descripción del producto
    details?: string;          // Opcional: material, suela, etc.
}