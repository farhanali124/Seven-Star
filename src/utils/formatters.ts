import { CartItem } from '../types/restaurant';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function calculateDeliveryFee(subtotal: number): number {
  if (subtotal === 0) return 0;
  return subtotal >= RESTAURANT_INFO.freeDeliveryThreshold ? 0 : RESTAURANT_INFO.deliveryFee;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  customer?: { name?: string; phone?: string; address?: string; notes?: string }
): string {
  const lines: string[] = [
    '*SEVEN STAR — New Culinary Order*',
    '--------------------------------',
  ];

  items.forEach((item, index) => {
    const customNames =
      item.customizations.length > 0
        ? ` (${item.customizations.map((c) => c.name).join(', ')})`
        : '';
    lines.push(
      `${index + 1}. ${item.menuItem.name} [${item.portionLabel}]${customNames} × ${item.quantity} = ${formatPKR(item.unitPrice * item.quantity)}`
    );
  });

  lines.push('--------------------------------');
  lines.push(`Subtotal: ${formatPKR(subtotal)}`);
  lines.push(`Delivery: ${deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}`);
  lines.push(`*Total Bill: ${formatPKR(total)}*`);

  if (customer?.name || customer?.phone || customer?.address) {
    lines.push('');
    lines.push('*Guest Details:*');
    if (customer.name) lines.push(`Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
    if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
}
