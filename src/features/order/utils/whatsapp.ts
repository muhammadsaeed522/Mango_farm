export const ORDER_WA_NUMBER = '923021875681';

export type OrderDraft = {
  name: string;
  phone: string;
  city: string;
  variety: string;
  qty: string;
  message: string;
};

export function buildOrderWhatsAppText(draft: OrderDraft) {
  const name = draft.name || 'Not provided';
  const phone = draft.phone || 'Not provided';
  const city = draft.city || 'Not provided';
  const variety = draft.variety || 'Not provided';
  const qty = draft.qty || 'Not provided';
  const msg = draft.message || '';

  // Keep the exact message formatting from the HTML version.
  return `🥭 *New Order – Abdullah Mango Farm*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📍 City: ${city}\n🥭 Variety: ${variety}\n📦 Quantity: ${qty}\n💬 Message: ${msg}`;
}

export function openOrderWhatsApp(draft: OrderDraft) {
  const text = buildOrderWhatsAppText(draft);
  window.open(`https://wa.me/${ORDER_WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
}

