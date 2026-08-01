/**
 * Narxni "125 000 so'm" ko'rinishida formatlaydi.
 */
export const formatPrice = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return '0 so\'m';
  return `${num.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
};
