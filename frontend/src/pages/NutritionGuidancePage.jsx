import React, { useState } from 'react';
import { Apple, Droplets, Info, ShieldAlert, Utensils, BookOpen } from 'lucide-react';

const SAMPLE_PLANS = {
  'Weight Loss': {
    subtitle: 'Moderate Calorie-Deficit Educational Example (~1,800 kcal/day)',
    meals: [
      { time: 'Breakfast', item: 'Vegetable oats upma / 3 egg whites + 1 whole egg + 1 slice multigrain toast + green tea' },
      { time: 'Lunch', item: '120g grilled paneer or chicken breast + 1 cup brown rice / 2 phulkas + mixed cucumber-tomato salad' },
      { time: 'Pre-Workout', item: '1 medium banana or black coffee + 5 soaked almonds' },
      { time: 'Post-Workout', item: '1 scoop whey protein or 200g low-fat Greek yogurt / roasted chana bowl' },
      { time: 'Dinner', item: 'Stir-fried tofu/fish with broccoli, bell peppers & clear lentil soup' },
    ],
  },
  'Muscle Building': {
    subtitle: 'High-Protein Surplus Educational Example (~2,700 kcal/day)',
    meals: [
      { time: 'Breakfast', item: '80g rolled oats cooked in milk + 1 scoop whey + 1 tbsp peanut butter + berries' },
      { time: 'Mid-Morning', item: 'Whole-grain sandwich with paneer/chicken + 1 fruit' },
      { time: 'Lunch', item: '180g lean chicken/soya chunks + 2 cups cooked rice + dal + sautéed greens' },
      { time: 'Post-Workout', item: '1 scoop whey protein isolate + 1 ripe banana + 500 ml water' },
      { time: 'Dinner', item: '2 whole-wheat rotis + 150g fish/paneer curry + mixed salad' },
    ],
  },
  'General Fitness': {
    subtitle: 'Balanced Maintenance Educational Example (~2,200 kcal/day)',
    meals: [
      { time: 'Breakfast', item: '2 moong dal chillas with mint chutney + 1 glass buttermilk' },
      { time: 'Lunch', item: '1 bowl rajma/chole + 1.5 cups steamed rice + curd + seasonal salad' },
      { time: 'Evening Snack', item: 'Handful of mixed nuts & seeds + 1 apple' },
      { time: 'Dinner', item: 'Grilled cottage cheese / eggs + sautéed vegetables + 2 multigrain rotis' },
    ],
  },
  Vegetarian: {
    subtitle: 'Plant-Forward High-Protein Educational Example (~2,300 kcal/day)',
    meals: [
      { time: 'Breakfast', item: 'Besan-paneer chilla (2 pcs) + 1 cup curd + chia seeds' },
      { time: 'Mid-Morning', item: '1 scoop plant-based pea/rice protein in water or almond milk' },
      { time: 'Lunch', item: 'Soya chunk pulao (50g dry soya) + dal tadka + cucumber raita' },
      { time: 'Snack', item: 'Roasted makhana + 30g roasted peanuts + 1 orange' },
      { time: 'Dinner', item: '150g grilled tofu/paneer + quinoa or 2 rotis + palak sabzi' },
    ],
  },
};

export default function NutritionGuidancePage() {
  const [activePlan, setActivePlan] = useState('Weight Loss');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Educational Fitness &amp; Recovery Hub
        </p>
        <h1 className="section-title mt-1">NUTRITION &amp; POST-WORKOUT GUIDANCE</h1>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-950/20 p-4 text-xs text-amber-200">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <strong className="uppercase tracking-wider">Educational Disclaimer:</strong> All meal
            examples, macronutrient notes, and supplement summaries on this page are{' '}
            <strong>educational examples only, not personalized medical prescriptions</strong>.
            Individual calorie and protein requirements vary by age, body weight, activity, and
            health status. Consult a qualified physician or registered dietitian before making major
            dietary changes.
          </div>
        </div>
      </div>

      {/* Core Guidance Pillars */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="card-surface p-6">
          <Utensils className="h-6 w-6 text-[#FF6B00]" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-white">
            Post-Workout Basics
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            After resistance or endurance training, pairing a complete protein source (20–35g
            protein) with complex carbohydrates helps replenish muscle glycogen and support normal
            tissue repair as part of total daily nutrition.
          </p>
        </div>

        <div className="card-surface p-6">
          <Droplets className="h-6 w-6 text-[#FF6B00]" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-white">
            Hydration Guidance
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            Drink water consistently throughout the day rather than only during workouts. During
            heavy sweating sessions exceeding 60 minutes, an electrolyte drink containing sodium
            and potassium helps replace lost fluids and minerals.
          </p>
        </div>

        <div className="card-surface p-6">
          <BookOpen className="h-6 w-6 text-[#FF6B00]" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-white">
            Supplement Education
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            Supplements are meant to complement—not replace—whole foods. Whey or plant protein
            powders offer convenient dietary protein, while creatine monohydrate and multivitamins
            should always be used according to label directions.
          </p>
        </div>
      </div>

      {/* Protein Sources Comparison */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Apple className="h-5 w-5 text-emerald-400" /> Vegetarian Protein Sources
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Paneer / Low-Fat Cottage Cheese (100g)</span>
              <strong className="text-[#FF6B00]">~18–20g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Soya Chunks (50g dry weight)</span>
              <strong className="text-[#FF6B00]">~26g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Greek Yogurt / Hung Curd (200g)</span>
              <strong className="text-[#FF6B00]">~16–18g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Firm Tofu (150g)</span>
              <strong className="text-[#FF6B00]">~15–18g protein</strong>
            </li>
            <li className="flex justify-between">
              <span>Moong Dal / Rajma / Chickpeas (1 cup cooked)</span>
              <strong className="text-[#FF6B00]">~14–16g protein</strong>
            </li>
          </ul>
        </div>

        <div className="card-surface p-6">
          <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Utensils className="h-5 w-5 text-[#FF6B00]" /> Non-Vegetarian Protein Sources
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Skinless Chicken Breast (100g cooked)</span>
              <strong className="text-[#FF6B00]">~29–31g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Whole Eggs (3 large eggs)</span>
              <strong className="text-[#FF6B00]">~18–19g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Rohu / Salmon / Tuna Fish (120g cooked)</span>
              <strong className="text-[#FF6B00]">~24–26g protein</strong>
            </li>
            <li className="flex justify-between border-b border-zinc-800 pb-2">
              <span>Egg Whites (5 large whites)</span>
              <strong className="text-[#FF6B00]">~18g protein</strong>
            </li>
            <li className="flex justify-between">
              <span>Lean Mutton / Turkey Cut (100g cooked)</span>
              <strong className="text-[#FF6B00]">~25–27g protein</strong>
            </li>
          </ul>
        </div>
      </div>

      {/* Interactive Sample Diet Plans */}
      <div className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
              Sample Educational Templates
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-white">
              Balanced Diet Examples
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(SAMPLE_PLANS).map((planKey) => (
              <button
                key={planKey}
                onClick={() => setActivePlan(planKey)}
                className={`rounded-xl px-4 py-2 text-xs font-bold uppercase ${
                  activePlan === planKey
                    ? 'bg-[#FF6B00] text-black'
                    : 'border border-zinc-800 bg-[#181818] text-zinc-300 hover:border-[#FF6B00]'
                }`}
              >
                {planKey}
              </button>
            ))}
          </div>
        </div>

        <div className="card-surface mt-6 p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FF6B00]">
            <Info className="h-4 w-4" />
            <span>{SAMPLE_PLANS[activePlan].subtitle}</span>
          </div>
          <div className="mt-5 grid gap-3">
            {SAMPLE_PLANS[activePlan].meals.map((meal) => (
              <div
                key={meal.time}
                className="flex flex-col gap-1 rounded-xl border border-zinc-800 bg-[#0d0d0d] p-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="w-32 shrink-0 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  {meal.time}
                </span>
                <span className="text-sm text-zinc-200">{meal.item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
