const INTERNAL_CODE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,79}$/;
const PRODUCT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function createInternalBarcode(productId) {
  const id = String(productId || '').trim();
  if (!PRODUCT_ID_PATTERN.test(id)) throw new Error('A stable product ID is required to generate an internal barcode.');
  return `S3331-${id.toUpperCase()}`;
}

export function isValidInternalBarcode(value) {
  return typeof value === 'string' && INTERNAL_CODE_PATTERN.test(value.trim());
}

export function normaliseBarcodeForComparison(value) {
  return String(value || '').trim().toUpperCase();
}
