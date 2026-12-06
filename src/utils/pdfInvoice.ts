import { jsPDF } from 'jspdf';
import type { OrderRecord, SiteConfig } from '../types';

export function downloadOrderInvoicePdf(order: OrderRecord, config: SiteConfig): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 48;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    options?: { size?: number; bold?: boolean; color?: [number, number, number]; align?: 'left' | 'right' | 'center' }
  ) => {
    doc.setFont('helvetica', options?.bold ? 'bold' : 'normal');
    doc.setFontSize(options?.size ?? 10);
    const [r, g, b] = options?.color ?? [32, 32, 30];
    doc.setTextColor(r, g, b);
    doc.text(text, x, yPos, { align: options?.align ?? 'left' });
  };

  // Header band
  doc.setFillColor(32, 32, 30);
  doc.rect(0, 0, pageWidth, 96, 'F');
  drawText('NEOPOLITAN PIZZA', 40, 42, { size: 20, bold: true, color: [247, 241, 231] });
  drawText('Premium Italian Dining · Waghodia Road', 40, 60, { size: 10, color: [197, 163, 106] });
  drawText('ORDER INVOICE', pageWidth - 40, 42, { size: 14, bold: true, color: [247, 241, 231], align: 'right' });
  drawText(`#${order.orderNumber}`, pageWidth - 40, 60, { size: 10, color: [197, 163, 106], align: 'right' });

  y = 122;
  drawText(config.address, 40, y, { size: 9, color: [90, 90, 86] });
  y += 14;
  drawText(`Phone: ${config.phone} · Hours: ${config.openingHours}`, 40, y, { size: 9, color: [90, 90, 86] });

  // Order & Customer Meta
  y += 28;
  doc.setDrawColor(220, 212, 198);
  doc.line(40, y, pageWidth - 40, y);
  y += 20;

  drawText('CUSTOMER DETAILS', 40, y, { size: 9, bold: true, color: [184, 58, 45] });
  drawText('ORDER INFORMATION', pageWidth / 2 + 20, y, { size: 9, bold: true, color: [184, 58, 45] });
  y += 16;

  drawText(order.customer.name, 40, y, { size: 10, bold: true });
  drawText(`Date: ${new Date(order.createdAt).toLocaleString('en-IN')}`, pageWidth / 2 + 20, y, { size: 10 });
  y += 14;

  drawText(`Mobile: ${order.customer.mobile}`, 40, y, { size: 9.5 });
  drawText(`Mode: ${order.customer.orderType === 'delivery' ? 'Home Delivery' : 'Takeaway Pickup'}`, pageWidth / 2 + 20, y, { size: 9.5 });
  y += 14;

  if (order.customer.email) {
    drawText(`Email: ${order.customer.email}`, 40, y, { size: 9.5 });
  }
  drawText(`Payment: ${order.paymentStatus}`, pageWidth / 2 + 20, y, { size: 9.5 });
  y += 14;

  if (order.customer.orderType === 'delivery') {
    const addrLine = `${order.customer.address}${order.customer.landmark ? `, Near ${order.customer.landmark}` : ''}, ${order.customer.city} - ${order.customer.pincode}`;
    const splitAddr = doc.splitTextToSize(`Address: ${addrLine}`, 230);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(splitAddr, 40, y);
    y += splitAddr.length * 12;
  }

  if (order.customer.specialInstructions) {
    y += 4;
    drawText(`Note: ${order.customer.specialInstructions}`, 40, y, { size: 9, color: [90, 90, 86] });
    y += 14;
  }

  // Items Table Header
  y += 18;
  doc.setFillColor(247, 241, 231);
  doc.rect(40, y - 14, pageWidth - 80, 22, 'F');
  drawText('ITEM', 48, y, { size: 9, bold: true });
  drawText('QTY', 330, y, { size: 9, bold: true, align: 'right' });
  drawText('PRICE', 430, y, { size: 9, bold: true, align: 'right' });
  drawText('TOTAL', pageWidth - 48, y, { size: 9, bold: true, align: 'right' });
  y += 18;

  for (const item of order.items) {
    if (y > 720) {
      doc.addPage();
      y = 48;
    }
    const label = `${item.name}${item.variantLabel ? ` (${item.variantLabel})` : ''}${item.jainPreparation ? ' [Jain]' : ''}`;
    drawText(label, 48, y, { size: 9.5 });
    drawText(String(item.quantity), 330, y, { size: 9.5, align: 'right' });
    drawText(`INR ${item.unitPrice}`, 430, y, { size: 9.5, align: 'right' });
    drawText(`INR ${item.unitPrice * item.quantity}`, pageWidth - 48, y, { size: 9.5, bold: true, align: 'right' });
    y += 18;
  }

  // Complimentary Items
  for (const freeItem of order.billing.complimentaryItems) {
    if (y > 720) {
      doc.addPage();
      y = 48;
    }
    drawText(`${freeItem.name} (${freeItem.reason})`, 48, y, { size: 9.5, color: [89, 99, 74] });
    drawText(String(freeItem.quantity), 330, y, { size: 9.5, color: [89, 99, 74], align: 'right' });
    drawText('FREE', 430, y, { size: 9.5, color: [89, 99, 74], align: 'right' });
    drawText('INR 0', pageWidth - 48, y, { size: 9.5, bold: true, color: [89, 99, 74], align: 'right' });
    y += 18;
  }

  y += 8;
  doc.setDrawColor(220, 212, 198);
  doc.line(40, y, pageWidth - 40, y);
  y += 20;

  // Totals
  drawText('Subtotal', 340, y, { size: 10 });
  drawText(`INR ${order.billing.subtotal}`, pageWidth - 48, y, { size: 10, align: 'right' });
  y += 16;

  if (order.billing.studentDiscountAmount > 0) {
    drawText('Student Offer (Extra 5% Off)', 340, y, { size: 10, color: [89, 99, 74] });
    drawText(`-INR ${order.billing.studentDiscountAmount}`, pageWidth - 48, y, {
      size: 10,
      color: [89, 99, 74],
      align: 'right',
    });
    y += 16;
  }

  drawText(
    order.customer.orderType === 'takeaway'
      ? 'Delivery Charge (Takeaway)'
      : order.billing.freeDeliveryUnlocked
      ? 'Delivery Charge (Free Offer > INR 499)'
      : 'Delivery Charge',
    340,
    y,
    { size: 10 }
  );
  drawText(
    order.billing.deliveryCharge === 0 ? 'FREE (INR 0)' : `INR ${order.billing.deliveryCharge}`,
    pageWidth - 48,
    y,
    { size: 10, color: order.billing.deliveryCharge === 0 ? [89, 99, 74] : [32, 32, 30], align: 'right' }
  );
  y += 16;

  if (order.billing.taxRate > 0) {
    drawText(`Tax (${order.billing.taxRate}%)`, 340, y, { size: 10 });
    drawText(`INR ${order.billing.taxAmount}`, pageWidth - 48, y, { size: 10, align: 'right' });
    y += 18;
  }

  doc.setDrawColor(32, 32, 30);
  doc.line(340, y - 6, pageWidth - 40, y - 6);
  drawText('GRAND TOTAL', 340, y + 8, { size: 12, bold: true });
  drawText(`INR ${order.billing.grandTotal}`, pageWidth - 48, y + 8, { size: 13, bold: true, color: [184, 58, 45], align: 'right' });

  y += 38;
  doc.setFillColor(242, 244, 238);
  doc.rect(40, y, pageWidth - 80, 44, 'F');
  drawText(
    'STUDENT SPECIAL: EXTRA 5% OFF FOR STUDENTS (CODE: STUDENT5)',
    52,
    y + 17,
    { size: 9.5, bold: true, color: [89, 99, 74] }
  );
  drawText(
    'Valid on dine-in & online orders with a valid student ID at Neopolitan Pizza, Waghodia Road.',
    52,
    y + 32,
    { size: 8.5, color: [32, 32, 30] }
  );

  y += 66;
  drawText('Thank you for dining with Neopolitan Pizza, Waghodia Road.', 40, y, { size: 9, color: [90, 90, 86] });
  drawText('GF 22, Arcade, Opp. Sumandeep Vidhyapeeth, Waghodia, Gujarat 391760', 40, y + 14, { size: 8.5, color: [130, 130, 125] });

  doc.save(`Neopolitan-Pizza-Invoice-${order.orderNumber}.pdf`);
}
