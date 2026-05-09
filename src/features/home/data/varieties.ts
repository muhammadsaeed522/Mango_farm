export type MangoVariety = {
  name: string;
  badge: string;
  gradient: string;
  desc: string;
  sweetnessPercent: number;
  season: string;
  origin: string;
  whatsappText: string;
};

export const mangoVarieties: MangoVariety[] = [
  {
    name: 'Chaunsa',
    badge: '⭐ Bestseller',
    gradient: 'linear-gradient(135deg,#FFD700,#FFA500)',
    desc: 'The king of mangoes. Fibreless, silky-smooth pulp with an intoxicating fragrance that fills the room.',
    sweetnessPercent: 95,
    season: 'Jul – Sep',
    origin: 'Multan',
    whatsappText: 'I want to order Chaunsa mangoes',
  },
  {
    name: 'Anwar Ratol',
    badge: '💛 Aromatic',
    gradient: 'linear-gradient(135deg,#FFBE00,#FF8C00)',
    desc: 'Tiny but mighty – this small, intensely sweet mango is prized for its extraordinary flavour and rich aroma.',
    sweetnessPercent: 100,
    season: 'Jun – Aug',
    origin: 'Rataul',
    whatsappText: 'I want to order Anwar Ratol mangoes',
  },
  {
    name: 'Sindhri',
    badge: '🌟 Popular',
    gradient: 'linear-gradient(135deg,#F4D03F,#F39C12)',
    desc: "Golden yellow, oblong giant with a honey-sweet, buttery pulp. Sindh's pride, loved all over Pakistan.",
    sweetnessPercent: 88,
    season: 'May – Jul',
    origin: 'Sindh',
    whatsappText: 'I want to order Sindhri mangoes',
  },
  {
    name: 'Langra',
    badge: '💚 Classic',
    gradient: 'linear-gradient(135deg,#8DB600,#5D8A00)',
    desc: 'Stays green even when ripe. Tangy-sweet, fibrous pulp with a distinctive zesty note unlike any other variety.',
    sweetnessPercent: 78,
    season: 'Jul – Aug',
    origin: 'Punjab',
    whatsappText: 'I want to order Langra mangoes',
  },
  {
    name: 'Dusehri',
    badge: '🍯 Sweet',
    gradient: 'linear-gradient(135deg,#E8B800,#C88F00)',
    desc: 'Slender and elongated with a turpentine-free, sweet fragrant pulp. A summer delicacy cherished for generations.',
    sweetnessPercent: 85,
    season: 'Jun – Jul',
    origin: 'Lucknow',
    whatsappText: 'I want to order Dusehri mangoes',
  },
];

