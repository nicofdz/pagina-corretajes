import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const PROPERTIES = [
      {
        title: 'Hermosa Casa en Frutillar',
        description: 'Preciosa casa estilo sureño con vista al lago.',
        price: 19000,
        currency: 'UF',
        type: 'Casa',
        operation: 'Venta',
        region: 'Los Lagos',
        commune: 'Frutillar',
        address: 'Camino a Punta Larga, Frutillar',
        bedrooms: 4,
        bathrooms: 3,
        surface_total: 5000,
        surface_built: 240,
        images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1965&auto=format&fit=crop'],
        featured: true
      },
       {
        title: 'Parcela con Vista al Volcán',
        description: 'Terreno plano ideal para construir, vista despejada.',
        price: 3500,
        currency: 'UF',
         type: 'Terreno',
        operation: 'Venta',
        region: 'Los Lagos',
        commune: 'Puerto Varas',
        address: 'Sector Ensenada, Puerto Varas',
        surface_total: 5000,
        surface_built: 0,
        images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2664&auto=format&fit=crop'],
        featured: true
      },
       {
        title: 'Moderno Departamento Centro',
        description: 'Departamento tipo estudio en pleno centro.',
         price: 5200,
        currency: 'UF',
         type: 'Departamento',
        operation: 'Venta',
        region: 'Araucanía',
        commune: 'Temuco',
        address: 'Av. Alemania 1230, Temuco',
        bedrooms: 2,
        bathrooms: 2,
        surface_total: 85,
        surface_built: 85,
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop'],
        featured: true
      }
  ];

  try {
    const { error } = await supabase.from('properties').insert(PROPERTIES);
    
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Database seeded successfully!' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
