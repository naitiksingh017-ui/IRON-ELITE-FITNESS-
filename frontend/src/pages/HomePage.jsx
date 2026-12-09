import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Dumbbell,
  Flame,
  ShieldCheck,
  Award,
  ArrowRight,
  Star,
  Check,
  Sparkles,
  Calendar,
} from 'lucide-react';
import api, { formatINR } from '../services/api';
import { BrandLogo } from '../assets/branding';
import ProductCard from '../components/ProductCard';
import SupplementCard from '../components/SupplementCard';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const TRANSFORMATIONS = [
  {
    name: 'Raghavendra Singh',
    program: '16-Week Muscle Building & Recomp',
    result: '-9.4 kg Fat | +4.2 kg Lean Mass (Demo Story)',
    permissionNote: 'Shared with written member permission (Demo Showcase)',
    quote:
      'Consistent 4-day barbell programming and structured post-workout protein habits transformed my energy and posture.',
    beforeImg:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Meera Krishnan',
    program: '12-Week Fat Loss & Functional Conditioning',
    result: '-7.8 kg Weight | 5K Run in 26 mins (Demo Story)',
    permissionNote: 'Shared with written member permission (Demo Showcase)',
    quote:
      'Coach Ananya built a sustainable routine I could actually maintain alongside a full-time tech job.',
    beforeImg:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
  },
];

export default function HomePage() {
  const [featuredEquipment, setFeaturedEquipment] = useState([]);
  const [featuredSupplements, setFeaturedSupplements] = useState([]);
  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [eqRes, supRes, planRes, trRes, revRes] = await Promise.all([
          api.get('/products?featured=true'),
          api.get('/supplements?featured=true'),
          api.get('/memberships/plans'),
          api.get('/training/trainers'),
          api.get('/community/reviews?targetType=Gym'),
        ]);
        setFeaturedEquipment((eqRes.data.products || []).slice(0, 4));
        setFeaturedSupplements((supRes.data.supplements || []).slice(0, 4));
        setPlans(planRes.data.plans || []);
        setTrainers((trRes.data.trainers || []).slice(0, 4));
        setReviews((revRes.data.reviews || []).slice(0, 3));
      } catch (err) {
        console.error('Failed to fetch homepage sections:', err);
      }
    };
    loadHomeData();
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-zinc-800/80">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/45" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6">
              <BrandLogo size="md" showTagline />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              <Flame className="h-3.5 w-3.5" />
              WELCOME TO THE NEXT LEVEL OF FITNESS.
            </span>

            <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl">
              YOUR FITNESS JOURNEY <span className="text-[#FF6B00]">STARTS HERE.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              IRON ELITE FITNESS is an all-in-one athletic ecosystem uniting commercial strength
              studios, certified personal coaching, pro-grade home gym equipment, and batch-verified
              sports nutrition built for beginners, everyday lifters, and competitive athletes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/memberships" className="btn-primary px-7 py-3.5 text-sm uppercase tracking-wider">
                Join Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/equipment" className="btn-secondary px-7 py-3.5 text-sm uppercase tracking-wider">
                Shop Now
              </Link>
              <Link
                to="/training"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-black/50 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                Explore Training
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-800/80 pt-8 sm:grid-cols-4">
              {[
                { val: '18,000+ sq.ft', label: 'Performance Floor' },
                { val: '100+ Gear', label: 'Commercial Racks & Cardio' },
                { val: '40+ Products', label: 'Equipment & Nutrition' },
                { val: '4.9 ★', label: 'Member Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold text-[#FF6B00] sm:text-3xl">
                    {stat.val}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* A. ABOUT OUR GYM */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
              About Our Gym
            </p>
            <h2 className="section-title mt-2">BUILT FOR DISCIPLINE, ENGINEERED FOR RESULTS.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Step into a zero-compromise training environment outfitted with calibrated competition
              plates, dual-pulley cable stations, turf sprint lanes, and climate-controlled recovery
              zones. Whether you are lifting for the first time or preparing for competition, our
              certified coaches keep every rep purposeful.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  Icon: Dumbbell,
                  title: 'Modern Equipment',
                  desc: '11-gauge power cages, competition bars, and AC motorized cardio decks.',
                },
                {
                  Icon: Award,
                  title: 'Professional Trainers',
                  desc: 'NSCA, ACE, and ISSA certified strength, mobility, and fat-loss coaches.',
                },
                {
                  Icon: ShieldCheck,
                  title: 'Authentic Nutrition',
                  desc: 'Batch-verified supplements with transparent ingredient & allergen labels.',
                },
                {
                  Icon: Sparkles,
                  title: 'Motivating Environment',
                  desc: 'Structured programming, digital QR check-ins, and progress analytics.',
                },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-zinc-800 bg-[#141414] p-4">
                  <Icon className="h-5 w-5 text-[#FF6B00]" />
                  <h3 className="mt-2.5 text-sm font-bold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80"
              alt="Iron Elite Squat Racks"
              className="h-64 w-full rounded-2xl object-cover sm:h-80"
            />
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
              alt="Iron Elite Free Weight Zone"
              className="mt-8 h-64 w-full rounded-2xl object-cover sm:h-80"
            />
          </div>
        </motion.div>
      </section>

      {/* B. FEATURED EQUIPMENT */}
      <section className="border-y border-zinc-800/80 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                Equipment Store
              </p>
              <h2 className="section-title mt-1">FEATURED GYM EQUIPMENT</h2>
            </div>
            <Link to="/equipment" className="btn-secondary px-5 py-2.5 text-xs uppercase">
              Shop All Equipment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredEquipment.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* C. FEATURED SUPPLEMENTS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                Sports Nutrition Marketplace
              </p>
              <h2 className="section-title mt-1">FEATURED SUPPLEMENTS</h2>
              <p className="mt-1 text-xs text-zinc-400">
                Whey protein, creatine, protein bars, electrolytes & recovery essentials (Demo Catalog).
              </p>
            </div>
            <Link to="/supplements" className="btn-secondary px-5 py-2.5 text-xs uppercase">
              Explore Supplements <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredSupplements.map((sup) => (
              <SupplementCard key={sup._id} supplement={sup} />
            ))}
          </div>
        </div>
      </section>

      {/* D. MEMBERSHIP PLANS */}
      <section className="border-y border-zinc-800/80 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
              All-Access Passes
            </p>
            <h2 className="section-title mt-1">MEMBERSHIP PLANS</h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
              Transparent INR pricing with instant digital QR membership cards and progress tracking.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan._id}
                className={`relative flex flex-col rounded-2xl border p-6 transition ${
                  plan.isPopular
                    ? 'border-[#FF6B00] bg-gradient-to-b from-[#FF6B00]/15 to-[#181818] shadow-glow'
                    : 'border-zinc-800 bg-[#181818] hover:border-zinc-600'
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#FF6B00] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-black">
                    Most Popular
                  </span>
                )}
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  {plan.durationLabel}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-white">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-extrabold text-white">
                    {formatINR(plan.price)}
                  </span>
                  <span className="text-xs text-zinc-400">/ {plan.durationLabel}</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">{plan.tagline}</p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-zinc-800 pt-5 text-xs text-zinc-200">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B00]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/memberships"
                  className={`mt-6 w-full py-2.5 text-center text-xs uppercase tracking-wider ${
                    plan.isPopular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. PERSONAL TRAINING */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                Certified Coaching Team
              </p>
              <h2 className="section-title mt-1">PERSONAL TRAINING</h2>
            </div>
            <Link to="/training" className="btn-secondary px-5 py-2.5 text-xs uppercase">
              View All 10 Programs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer) => (
              <div key={trainer._id} className="card-surface overflow-hidden hover:border-[#FF6B00]/60">
                <div className="aspect-[4/3] overflow-hidden bg-zinc-900">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#FF6B00]">
                      {trainer.experienceYears}+ Years Exp
                    </span>
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {trainer.rating}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                    {trainer.name}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {trainer.specialization.slice(0, 3).map((sp) => (
                      <span
                        key={sp}
                        className="rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                  <Link to="/training" className="btn-primary mt-5 w-full py-2.5 text-xs uppercase">
                    <Calendar className="h-3.5 w-3.5" />
                    Book a Session
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. FITNESS TRANSFORMATION */}
      <section className="border-y border-zinc-800/80 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
              Member Milestones
            </p>
            <h2 className="section-title mt-1">FITNESS TRANSFORMATIONS</h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-zinc-400">
              All transformation showcases are featured with member consent for educational &amp;
              demonstration purposes. Individual results vary with consistency and nutrition.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {TRANSFORMATIONS.map((item) => (
              <div key={item.name} className="card-surface overflow-hidden p-5 sm:p-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative overflow-hidden rounded-xl">
                    <img src={item.beforeImg} alt="Before" className="h-48 w-full object-cover" />
                    <span className="absolute left-2.5 top-2.5 rounded bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-200">
                      Phase 1 (Before)
                    </span>
                  </div>
                  <div className="relative overflow-hidden rounded-xl">
                    <img src={item.afterImg} alt="After" className="h-48 w-full object-cover" />
                    <span className="absolute left-2.5 top-2.5 rounded bg-[#FF6B00] px-2 py-0.5 text-[10px] font-bold uppercase text-black">
                      Current (After)
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {item.name}
                    </h3>
                    <span className="rounded-full bg-[#FF6B00]/15 px-3 py-1 text-xs font-semibold text-[#FF6B00]">
                      {item.result}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-zinc-400">{item.program}</p>
                  <p className="mt-3 text-sm italic text-zinc-300">“{item.quote}”</p>
                  <p className="mt-2 text-[11px] text-zinc-500">{item.permissionNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CUSTOMER REVIEWS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
              Community Feedback
            </p>
            <h2 className="section-title mt-1">MEMBER REVIEWS</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <div key={rev._id} className="card-surface flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-white">{rev.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">“{rev.comment}”</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4 text-xs">
                  <span className="font-semibold text-white">{rev.userName}</span>
                  <span className="text-emerald-400">Verified Member</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
