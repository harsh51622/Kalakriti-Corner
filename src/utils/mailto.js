import { BRAND_CONFIG } from "../data/brand.js";

export function buildProductInquiryMailto({
  name,
  price,
  category,
  customizationNote = "",
  quantity = 1,
}) {
  const subject = `Product Inquiry - ${name}`;

  const lines = [
    "Hello Kalakriti Corner Studio,",
    "",
    "I am interested in the following creation:",
    "",
    `Product Name: ${name}`,
    `Product Price: ${price}`,
    `Product Category: ${category}`,
    `Quantity: ${quantity}`,
  ];

  if (customizationNote) {
    lines.push(`Preferred Customization: ${customizationNote}`);
  }

  lines.push(
    "",
    "Please share more details about availability, customization timelines, and ordering.",
    "",
    "Thank you."
  );

  return `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildCartInquiryMailto(items, totalAmount) {
  const subject = `Order & Customization Inquiry (${items.length} ${
    items.length === 1 ? "Item" : "Items"
  }) - ${BRAND_CONFIG.name}`;

  const itemLines = items.map((item, idx) => {
    const customPart = item.customization ? ` | Customization: ${item.customization}` : "";
    return `${idx + 1}. ${item.name} — Qty: ${item.quantity} × ₹${item.priceNumeric.toLocaleString(
      "en-IN"
    )} = ₹${(item.priceNumeric * item.quantity).toLocaleString("en-IN")}${customPart}`;
  });

  const body = [
    "Hello Kalakriti Corner Studio,",
    "",
    "I would like to inquire about ordering the following curated handmade selections:",
    "",
    ...itemLines,
    "",
    `Estimated Subtotal: ₹${totalAmount.toLocaleString("en-IN")}`,
    "",
    "Please confirm availability, personalization details, and shipping timeline.",
    "",
    "Thank you.",
  ].join("\n");

  return `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildGeneralInquiryMailto(topic = "General Studio Inquiry") {
  const subject = `${topic} - ${BRAND_CONFIG.name}`;
  const body = [
    "Hello Kalakriti Corner Studio,",
    "",
    "I would like to inquire about your handmade collections, custom wedding stationery, or curated gift packages.",
    "",
    "Please share availability and next steps.",
    "",
    "Thank you.",
  ].join("\n");

  return `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppLink(customMessage) {
  const msg = customMessage || BRAND_CONFIG.whatsappPrefill;
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
