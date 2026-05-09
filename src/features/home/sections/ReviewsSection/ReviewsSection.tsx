const reviews = [
  {
    avatar: '👨',
    name: 'Muhammad Bilal',
    city: '📍 Lahore',
    text: "The Chaunsa mangoes from Abdullah Farm are absolutely divine. I've been ordering for 3 years and the quality never drops. Best in Pakistan!",
  },
  {
    avatar: '👩',
    name: 'Fatima Zara',
    city: '📍 Karachi',
    text: 'Ordered Anwar Ratol and Sindhri together. The aroma in my house was amazing! Packaging was excellent – zero bruised mangoes. Will order again.',
  },
  {
    avatar: '👨',
    name: 'Ahmed Raza',
    city: '📍 Islamabad',
    text: "Fast delivery to Islamabad! The mangoes were perfectly ripe. You can really taste that they're organically grown. Abdullah Farm is a gem!",
  },
  {
    avatar: '👩',
    name: 'Sana Malik',
    city: '📍 Faisalabad',
    text: 'My family orders every mango season. The Langra variety is my personal favourite – the tanginess is unmatched. Highly recommended business!',
  },
  {
    avatar: '👨',
    name: 'Usman Khan',
    city: '📍 Rawalpindi',
    text: 'Excellent service and the WhatsApp ordering is super easy! Got my box delivered fresh in 24 hours. The team is very responsive and helpful.',
  },
  {
    avatar: '👨',
    name: 'Hassan Ali',
    city: '📍 Dubai (shipped to Pakistan)',
    text: 'I sent a gift box of Dusehri mangoes to my parents in Multan. They were overjoyed! The presentation was beautiful and mangoes were absolutely fresh.',
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews">
      <div className="section-header center reveal">
        <span className="section-tag">Customer Love</span>
        <h2 className="section-title">
          What Our <span>Customers Say</span>
        </h2>
        <p className="section-sub">Real reviews from real mango lovers across Pakistan.</p>
      </div>

      <div className="reviews-grid">
        {reviews.map((r) => (
          <div className="review-card reveal" key={r.name}>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">{r.text}</p>
            <div className="review-author">
              <div className="review-avatar">{r.avatar}</div>
              <div>
                <div className="review-name">{r.name}</div>
                <div className="review-city">{r.city}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

