import React, { useEffect, useState, useCallback } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const GROUPS = ['ALL', 'STRENGTH EQUIPMENT', 'CARDIO EQUIPMENT', 'GYM ACCESSORIES'];

export default function EquipmentStorePage() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ categories: [], brands: [] });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    categoryGroup: 'ALL',
    category: 'ALL',
    brand: 'ALL',
    maxPrice: '',
    sort: 'featured',
  });

  useEffect(() => {
    api.get('/products/meta').then(({ data }) => {
      setMeta({ categories: data.categories || [], brands: data.brands || [] });
    });
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set('search', filters.search);
      if (filters.categoryGroup !== 'ALL') params.set('categoryGroup', filters.categoryGroup);
      if (filters.category !== 'ALL') params.set('category', filters.category);
      if (filters.brand !== 'ALL') params.set('brand', filters.brand);
      if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
      if (filters.sort) params.set('sort', filters.sort);

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.products || []);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 200);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const resetFilters = () =>
    setFilters({
      search: '',
      categoryGroup: 'ALL',
      category: 'ALL',
      brand: 'ALL',
      maxPrice: '',
      sort: 'featured',
    });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Commercial &amp; Home Gym Hardware
        </p>
        <h1 className="section-title mt-1">GYM EQUIPMENT STORE</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Strength machines, free weights, cardio systems, and training accessories (Demo Catalog
          with INR pricing). Free shipping on orders above ₹2,999.
        </p>

        {/* Category Group Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {GROUPS.map((grp) => (
            <button
              key={grp}
              onClick={() => setFilters((f) => ({ ...f, categoryGroup: grp, category: 'ALL' }))}
              className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                filters.categoryGroup === grp
                  ? 'bg-[#FF6B00] text-black'
                  : 'border border-zinc-800 bg-[#181818] text-zinc-300 hover:border-[#FF6B00]'
              }`}
            >
              {grp === 'ALL' ? 'All Equipment' : grp}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-zinc-800 bg-[#141414] p-4 md:grid-cols-12">
        <div className="relative md:col-span-4">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            placeholder="Search dumbbells, racks, treadmills..."
            className="input-dark pl-10"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={filters.category}
            onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
            className="input-dark"
          >
            <option value="ALL">All Categories</option>
            {meta.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={filters.maxPrice}
            onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
            className="input-dark"
          >
            <option value="">Any Price</option>
            <option value="2500">Under ₹2,500</option>
            <option value="15000">Under ₹15,000</option>
            <option value="45000">Under ₹45,000</option>
            <option value="90000">Under ₹90,000</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={filters.sort}
            onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
            className="input-dark"
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="bestselling">Best Selling</option>
          </select>
        </div>

        <div className="flex items-center justify-end md:col-span-1">
          <button
            onClick={resetFilters}
            title="Reset Filters"
            className="flex h-10 w-full items-center justify-center rounded-lg border border-zinc-700 bg-[#181818] text-zinc-300 hover:border-[#FF6B00] hover:text-[#FF6B00]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
        <span className="flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF6B00]" />
          Showing <strong className="text-white">{products.length}</strong> equipment products
        </span>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-96 animate-pulse rounded-2xl bg-[#181818]" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="card-surface mt-10 p-12 text-center">
          <p className="text-lg font-bold text-white">No matching equipment found.</p>
          <p className="mt-1 text-sm text-zinc-400">Try clearing or adjusting your filters.</p>
          <button onClick={resetFilters} className="btn-primary mt-5 text-xs uppercase">
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
