const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { slugify } = require('../utils/generateCode');

exports.getProducts = asyncHandler(async (req, res) => {
  const {
    search,
    categoryGroup,
    category,
    brand,
    minPrice,
    maxPrice,
    sort = 'featured',
    featured,
    inStock,
  } = req.query;

  const query = { isActive: true };

  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [{ name: regex }, { brand: regex }, { category: regex }, { description: regex }];
  }
  if (categoryGroup && categoryGroup !== 'ALL') {
    query.categoryGroup = categoryGroup;
  }
  if (category && category !== 'ALL') {
    query.category = category;
  }
  if (brand && brand !== 'ALL') {
    query.brand = brand;
  }
  if (featured === 'true') {
    query.isFeatured = true;
  }
  if (inStock === 'true') {
    query.stock = { $gt: 0 };
  }
  if (minPrice || maxPrice) {
    query.finalPrice = {};
    if (minPrice) query.finalPrice.$gte = Number(minPrice);
    if (maxPrice) query.finalPrice.$lte = Number(maxPrice);
  }

  let sortOption = { isFeatured: -1, createdAt: -1 };
  if (sort === 'price_asc') sortOption = { finalPrice: 1 };
  else if (sort === 'price_desc') sortOption = { finalPrice: -1 };
  else if (sort === 'rating') sortOption = { rating: -1 };
  else if (sort === 'bestselling') sortOption = { soldCount: -1 };

  const products = await Product.find(query).sort(sortOption);
  res.json({ success: true, count: products.length, products });
});

exports.getEquipmentMeta = asyncHandler(async (_req, res) => {
  const categories = await Product.distinct('category', { isActive: true });
  const brands = await Product.distinct('brand', { isActive: true });
  res.json({
    success: true,
    groups: ['STRENGTH EQUIPMENT', 'CARDIO EQUIPMENT', 'GYM ACCESSORIES'],
    categories: categories.sort(),
    brands: brands.sort(),
  });
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Equipment product not found.' });
  }
  res.json({ success: true, product });
});

exports.createProduct = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = `${slugify(payload.name)}-${Date.now().toString().slice(-4)}`;
  if (!payload.images || payload.images.length === 0) {
    payload.images = [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    ];
  }
  const product = await Product.create(payload);
  res.status(201).json({ success: true, product });
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Equipment product not found.' });
  }

  Object.assign(product, req.body);
  await product.save();
  res.json({ success: true, product });
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Equipment product not found.' });
  }
  res.json({ success: true, message: 'Product removed successfully.' });
});
