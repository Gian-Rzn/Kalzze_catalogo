import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Producto } from './producto.model';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      'https://izddrbrgpppixcjdyfie.supabase.co',     // Project Settings -> API -> Project URL
      'sb_publishable_LHtalokyEnzC2GcZO88HTA_kErJXeTN' // Project Settings -> API -> anon public key
    );
  }

  async getProductos(): Promise<Producto[]> {
    const { data, error } = await this.supabase
      .from('productos')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Error cargando productos:', error);
      return [];
    }

    return (data || []).map((row) => ({
      id: row.id,
      code: row.code,
      brand: row.brand,
      title: row.title,
      categories: Array.isArray(row.categories) ? row.categories : [],
      color: row.color,
      colorHex: row.color_hex,
      size: row.size,
      availableSizes: row.available_sizes || [],
      price: Number(row.price),
      oldPrice: row.old_price ? Number(row.old_price) : undefined,
      discount: row.discount,
      image: row.image,
      images: row.images || [],
      description: row.description,
      details: row.details
    }));
  }
}