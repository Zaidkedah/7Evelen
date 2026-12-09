const HANDOFF_VERSION = 1;
const HANDOFF_ROUTE_PREFIX = 'handoff/v1/';
const ALLOWED_ROLES = new Set(['food', 'includedDrink', 'premiumReplacement', 'optionalSide']);
const REQUIRED_KEYS = ['v', 'promotionId', 'configVersion', 'createdAt', 'items'];

function assertPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('The customer selection code is not a valid object.');
  }
  if (Object.keys(payload).sort().join(',') !== [...REQUIRED_KEYS].sort().join(',')) {
    throw new Error('The customer selection code contains unsupported data.');
  }
  if (payload.v !== HANDOFF_VERSION) throw new Error('This customer selection code version is not supported.');
  if (typeof payload.promotionId !== 'string' || !/^[a-z0-9-]{1,40}$/.test(payload.promotionId)) {
    throw new Error('The customer selection code has an invalid promotion.');
  }
  if (typeof payload.configVersion !== 'string' || payload.configVersion.length > 40) {
    throw new Error('The customer selection code has an invalid catalogue version.');
  }
  if (!Number.isSafeInteger(payload.createdAt) || payload.createdAt < 0) {
    throw new Error('The customer selection code has an invalid creation time.');
  }
  if (!Array.isArray(payload.items) || payload.items.length < 2 || payload.items.length > 3) {
    throw new Error('The customer selection code must contain a food and a drink, with an optional side.');
  }
  const roles = new Set();
  for (const item of payload.items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)
      || Object.keys(item).sort().join(',') !== 'id,role'
      || !ALLOWED_ROLES.has(item.role)
      || typeof item.id !== 'string'
      || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id)
      || roles.has(item.role)) {
      throw new Error('The customer selection code contains an invalid item.');
    }
    roles.add(item.role);
  }
  if (!roles.has('food') || (!roles.has('includedDrink') && !roles.has('premiumReplacement'))) {
    throw new Error('The customer selection code must include a food and a drink.');
  }
}

export function encodeCustomerHandoff(payload) {
  assertPayload(payload);
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function decodeCustomerHandoff(encoded) {
  if (typeof encoded !== 'string' || !/^[A-Za-z0-9_-]{1,1800}$/.test(encoded)) {
    throw new Error('The customer selection code is missing or malformed.');
  }
  let payload;
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    payload = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error('The customer selection code could not be decoded.');
  }
  assertPayload(payload);
  return payload;
}

export function createCustomerHandoffPayload({ promotionId, configVersion, items, createdAt = Date.now() }) {
  const payload = {
    v: HANDOFF_VERSION,
    promotionId,
    configVersion,
    createdAt,
    items: items.map(({ role, id }) => ({ role, id })),
  };
  assertPayload(payload);
  return payload;
}

export function customerHandoffUrl(baseUrl, payload) {
  const encoded = encodeCustomerHandoff(payload);
  return `${String(baseUrl).split('#')[0]}#${HANDOFF_ROUTE_PREFIX}${encoded}`;
}

export function parseCustomerHandoffRoute(hash) {
  const match = String(hash || '').replace(/^#/, '').match(/^handoff\/v1\/([A-Za-z0-9_-]{1,1800})$/);
  if (!match) throw new Error('This customer selection link is not valid.');
  return decodeCustomerHandoff(match[1]);
}
