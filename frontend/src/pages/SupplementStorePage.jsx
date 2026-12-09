import React, { useEffect, useState, useCallback } from 'react';
import { Search, ShieldAlert, RotateCcw } from 'lucide-react';
import api from '../services/api';
import SupplementCard from '../components/SupplementCard';

const GROUPS = [
  'ALL',
  'PROTEIN SUPPLEMENTS',
  'MUSCLE BUILDING AND PERFORMANCE',
  'POST-WORKOUT RECOVERY',
  'GENERAL NUTRITION',
];

export default function SupplementStorePage() {
  const [supplements, setSupplements] = useState([]);
  const [meta, setMeta] = useState({
    proteinTypes: [],
    brands: [],
    flavours: [],
    weights: [],
  });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    categoryGroup: 'ALL',
    proteinType: 'ALL',
    brand: 'ALL',
    flavour: 'ALL',
    weight: 'ALL',
    maxPrice: '',
    sort: 'featured',
  });

  useEffect(() => {
    api.get('/supplements/meta').then(({ data }) => {
      setMeta({
        proteinTypes: data.proteinTypes || [],
        brands: data.brands || [],
        flavours: data.flavours || [],
        weights: data.weights || [],
      });
    });
  }, []);

  const fetchSupplements = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => {
        if (v && v !== 'ALL') params.set(k, v);
      });
      const { data } = await api.get(`/supplements?${params.toString()}`);
      setSupplements(data.supplements || []);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchSupplements, 200);
    return () => clearTimeout(timer);
  }, [fetchSupplements]);

  const reset = () =>
    setFilters({
      search: '',
      categoryGroup: 'ALL',
      proteinType: 'ALL',
      brand: 'ALL',
      flavour: 'ALL',
      weight: 'ALL',
      maxPrice: '',
      sort: 'featured',
    });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Authentic Sports Nutrition Marketplace
        </p>
        <h1 className="section-title mt-1">SUPPLEMENTS &amp; SPORTS NUTRITION</h1>
        <p className="mt-2 max-w-3xl text-sm text-zinc-400">
          Browse demo protein powders, creatine, electrolytes, recovery blends, protein bars, and
          daily micronutrients with full manufacturer nutrition labels, allergen warnings, and batch
          verification details.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs text-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>
            <strong>Important Advisory:</strong> Nutrition labels shown reflect standard demo
            manufacturer declarations. Dietary supplements are not intended to diagnose, treat, cure,
            or prevent any disease. Check allergen warnings and consult a qualified physician or
            registered dietitian before use.
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {GROUPS.map((grp) => (
            <button
              key={grp}
              onClick={() => setFilters((f) => ({ ...f, categoryGroup: grp }))}
              className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                filters.categoryGroup === grp
                  ? 'bg-[#FF6B00] text-black'
                  : 'border border-zinc-800 bg-[#181818] text-zinc-300 hover:border-[#FF6B00]'
              }`}
            >
              {grp === 'ALL' ? 'All Nutrition' : grp}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-zinc-800 bg-[#141414] p-4 sm:grid-cols-2 lg:grid-cols-7">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            placeholder="Search whey, creatine, bars..."
            className="input-dark pl-10"
          />
        </div>

        <select
          value={filters.proteinType}
          onChange={(e) => setFilters((f) => ({ ...f, proteinType: e.target.value }))}
          className="input-dark"
        >
          <option value="ALL">All Types</option>
          {meta.proteinTypes.map((pt) => (
            <option key={pt} value={pt}>
              {pt}
            </option>
          ))}
        </select>

        <select
          value={filters.brand}
          onChange={(e) => setFilters((f) => ({ ...f, brand: e.target.value }))}
          className="input-dark"
        >
          <option value="ALL">All Brands</option>
          {meta.brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={filters.flavour}
          onChange={(e) => setFilters((f) => ({ ...f, flavour: e.target.value }))}
          className="input-dark"
        >
          <option value="ALL">All Flavours</option>
          {meta.flavours.map((fl) => (
            <option key={fl} value={fl}>
              {fl}
            </option>
          ))}
        </select>

        <select
          value={filters.weight}
          onChange={(e) => setFilters((f) => ({ ...f, weight: e.target.value }))}
          className="input-dark"
        >
          <option value="ALL">All Weights</option>
          {meta.weights.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <select
            value={filters.maxPrice}
            onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
            className="input-dark flex-1"
          >
            <option value="">Any ₹</option>
            <option value="1200">≤ ₹1,200</option>
            <option value="3000">≤ ₹3,000</option>
            <option value="6500">≤ ₹6,500</option>
          </select>
          <button
            onClick={reset}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-[#181818] text-zinc-300 hover:border-[#FF6B00] hover:text-[#FF6B00]"
            title="Reset Filters"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
        <span>
          Showing <strong className="text-white">{supplements.length}</strong> supplement products
        </span>
        <select
          value={filters.sort}
          onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
          className="rounded-lg border border-zinc-800 bg-[#141414] px-3 py-1.5 text-xs text-white"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="bestselling">Best Selling</option>
        </select>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-96 animate-pulse rounded-2xl bg-[#181818]" />
          ))}
        </div>
      ) : supplements.length === 0 ? (
        <div className="card-surface mt-10 p-12 text-center">
          <p className="text-lg font-bold text-white">No supplements match your current filters.</p>
          <button onClick={reset} className="btn-primary mt-5 text-xs uppercase">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {supplements.map((sup) => (
            <SupplementCard key={sup._id} supplement={sup} />
          ))}
        </div>
      )}
    </div>
  );
}
