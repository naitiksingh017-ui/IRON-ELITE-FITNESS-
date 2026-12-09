const Supplement = require('../models/Supplement');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { slugify } = require('../utils/generateCode');

exports.getSupplements = asyncHandler(async (req, res) => {
  const {
    search,
    categoryGroup,
    proteinType,
    brand,
    flavour,
    weight,
    minPrice,
    maxPrice,
    sort = 'featured',
    featured,
  } = req.query;

  const query = { isActive: true };

  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [
      { name: regex },
      { brand: regex },
      { category: regex },
      { flavour: regex },
      { description: regex },
    ];
  }
  if (categoryGroup && categoryGroup !== 'ALL') query.categoryGroup = categoryGroup;
  if (proteinType && proteinType !== 'ALL') query.proteinType = proteinType;
  if (brand && brand !== 'ALL') query.brand = brand;
  if (flavour && flavour !== 'ALL') query.flavour = flavour;
  if (weight && weight !== 'ALL') query.weight = weight;
  if (featured === 'true') query.isFeatured = true;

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

  const supplements = await Supplement.find(query).sort(sortOption);
  res.json({ success: true, count: supplements.length, supplements });
});

exports.getSupplementMeta = asyncHandler(async (_req, res) => {
  const [proteinTypes, brands, flavours, weights] = await Promise.all([
    Supplement.distinct('proteinType', { isActive: true }),
    Supplement.distinct('brand', { isActive: true }),
    Supplement.distinct('flavour', { isActive: true }),
    Supplement.distinct('weight', { isActive: true }),
  ]);

  res.json({
    success: true,
    groups: [
      'PROTEIN SUPPLEMENTS',
      'MUSCLE BUILDING AND PERFORMANCE',
      'POST-WORKOUT RECOVERY',
      'GENERAL NUTRITION',
    ],
    proteinTypes: proteinTypes.sort(),
    brands: brands.sort(),
    flavours: flavours.sort(),
    weights: weights.sort(),
  });
});

exports.getSupplementById = asyncHandler(async (req, res) => {
  const supplement = await Supplement.findById(req.params.id);
  if (!supplement) {
    return res.status(404).json({ success: false, message: 'Supplement not found.' });
  }
  res.json({ success: true, supplement });
});

exports.createSupplement = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = `${slugify(payload.name)}-${Date.now().toString().slice(-4)}`;
  if (!payload.images || payload.images.length === 0) {
    payload.images = [
      'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80',
    ];
  }
  const supplement = await Supplement.create(payload);
  res.status(201).json({ success: true, supplement });
});

exports.updateSupplement = asyncHandler(async (req, res) => {
  const supplement = await Supplement.findById(req.params.id);
  if (!supplement) {
    return res.status(404).json({ success: false, message: 'Supplement not found.' });
  }
  Object.assign(supplement, req.body);
  await supplement.save();
  res.json({ success: true, supplement });
});

exports.deleteSupplement = asyncHandler(async (req, res) => {
  const supplement = await Supplement.findByIdAndDelete(req.params.id);
  if (!supplement) {
    return res.status(404).json({ success: false, message: 'Supplement not found.' });
  }
  res.json({ success: true, message: 'Supplement removed successfully.' });
});
