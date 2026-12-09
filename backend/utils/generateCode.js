const crypto = require('crypto');

const slugify = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const generateOrderNumber = () => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `IEF-ORD-${datePart}-${rand}`;
};

const generateMemberCode = () => {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `IEF-${year}-${rand}`;
};

module.exports = { slugify, generateOrderNumber, generateMemberCode };
