type GalleryItem = {
  height: number;
  c1: string;
  c2: string;
  emoji: string;
  fontSizeRem: number;
  overlay: string;
};

const gallery: GalleryItem[] = [
  { height: 240, c1: '#1A7A0A', c2: '#4AB020', emoji: '🌳', fontSizeRem: 5, overlay: '🌳 Our Orchards' },
  { height: 160, c1: '#FFD700', c2: '#FFA500', emoji: '🥭', fontSizeRem: 4, overlay: '🥭 Ripe Mangoes' },
  { height: 200, c1: '#F39C12', c2: '#E67E22', emoji: '🧺', fontSizeRem: 4.5, overlay: '🧺 Fresh Baskets' },
  { height: 180, c1: '#27AE60', c2: '#1ABC9C', emoji: '🌿', fontSizeRem: 4, overlay: '🌿 Green Leaves' },
  { height: 260, c1: '#E8B800', c2: '#C88F00', emoji: '🏡', fontSizeRem: 5.5, overlay: '🏡 Farm House' },
  { height: 150, c1: '#FF8C42', c2: '#D4681A', emoji: '✂️', fontSizeRem: 3.5, overlay: '✂️ Harvesting' },
  { height: 200, c1: '#2D6A1F', c2: '#8AB52A', emoji: '📦', fontSizeRem: 4, overlay: '📦 Packing Process' },
  { height: 170, c1: '#F5A623', c2: '#E8831A', emoji: '🚚', fontSizeRem: 4, overlay: '🚚 Delivery' },
];

export default function GallerySection() {
  return (
    <section id="gallery">
      <div className="section-header center reveal">
        <span className="section-tag">From Our Farm</span>
        <h2 className="section-title">
          A Glimpse of Our <span>Orchards</span>
        </h2>
        <p className="section-sub">From blossom to basket — witness the journey of our premium mangoes.</p>
      </div>

      <div className="gallery-grid">
        {gallery.map((g) => (
          <div className="gallery-item reveal" key={g.overlay}>
            <div
              className="gallery-box"
              style={{
                height: `${g.height}px`,
                // CSS variables used by global styles.
                ['--c1' as never]: g.c1,
                ['--c2' as never]: g.c2,
                fontSize: `${g.fontSizeRem}rem`,
              }}
            >
              {g.emoji}
            </div>
            <div className="gallery-overlay">{g.overlay}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

