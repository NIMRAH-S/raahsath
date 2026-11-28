import { ArrowRight, Calculator, Fuel, Users } from 'lucide-react';
import { useState } from 'react';

interface FuelSplitterProps {
  onUseCostInPost: (costPerSeat: number) => void;
}

export function FuelSplitter({ onUseCostInPost }: FuelSplitterProps) {
  const [distanceKm, setDistanceKm] = useState<number>(15);
  const [isRoundTrip, setIsRoundTrip] = useState<boolean>(false);
  const [fuelPrice, setFuelPrice] = useState<number>(265);
  const [mileageKmPerLitre, setMileageKmPerLitre] = useState<number>(13);
  const [riders, setRiders] = useState<number>(3);

  const effectiveDistance = isRoundTrip ? distanceKm * 2 : distanceKm;
  const safeMileage = Math.max(4, mileageKmPerLitre);
  const safeRiders = Math.max(2, riders);

  const litresUsed = effectiveDistance / safeMileage;
  const totalFuelCost = Math.round(litresUsed * fuelPrice);
  const perPersonCost = Math.round(totalFuelCost / safeRiders);
  const monthlySavingsVsSolo = Math.max(0, (totalFuelCost - perPersonCost) * 20);

  return (
    <section id="fuel-splitter" className="py-12 sm:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Fair Fare Calculator
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Fuel Cost Splitter
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Calculate a transparent per-seat contribution based on your route distance, car mileage, and current petrol price.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Calculator className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>Trip Parameters</span>
              </div>

              <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setIsRoundTrip(false)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    !isRoundTrip
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  One-Way
                </button>
                <button
                  type="button"
                  onClick={() => setIsRoundTrip(true)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    isRoundTrip
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Round Trip
                </button>
              </div>
            </div>

            {/* Distance slider + number */}
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label htmlFor="split-distance" className="font-medium text-slate-700 dark:text-slate-200">
                  One-way route distance
                </label>
                <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                  {distanceKm} km
                </span>
              </div>
              <input
                id="split-distance"
                type="range"
                min={2}
                max={45}
                step={1}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full accent-teal-700 dark:accent-teal-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono tabular-nums mt-1">
                <span>2 km</span>
                <span>20 km</span>
                <span>45 km</span>
              </div>
            </div>

            {/* Fuel price & car average */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="split-fuel-price"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Petrol price (PKR / Litre)
                </label>
                <div className="relative">
                  <Fuel className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="split-fuel-price"
                    type="number"
                    min={100}
                    max={600}
                    value={fuelPrice}
                    onChange={(e) => setFuelPrice(Math.max(100, Number(e.target.value) || 0))}
                    className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="split-mileage"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Car fuel average (km / Litre)
                </label>
                <input
                  id="split-mileage"
                  type="number"
                  min={5}
                  max={30}
                  value={mileageKmPerLitre}
                  onChange={(e) => setMileageKmPerLitre(Math.max(5, Number(e.target.value) || 5))}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>

            {/* Number of riders */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>Total people splitting (including driver)</span>
                </span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-white font-semibold">
                  {riders} people
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[2, 3, 4, 5].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setRiders(count)}
                    className={`min-h-[44px] rounded-xl border font-mono text-sm font-semibold tabular-nums transition-colors ${
                      riders === count
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculated Result Card */}
          <div className="lg:col-span-5 rounded-2xl border border-teal-800/20 dark:border-teal-700/40 bg-teal-900 dark:bg-teal-950 text-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-teal-200">
                Per-Person Share ({isRoundTrip ? 'Round Trip' : 'One-Way'})
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-white">
                  PKR {perPersonCost}
                </span>
                <span className="text-sm text-teal-200">/ rider</span>
              </div>

              <div className="mt-6 space-y-3 pt-5 border-t border-teal-800/80 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-teal-200">Total fuel cost</span>
                  <span className="font-mono font-semibold tabular-nums">PKR {totalFuelCost}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-teal-200">Fuel consumed</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {litresUsed.toFixed(1)} L
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-teal-200">Monthly savings (20 days)</span>
                  <span className="font-mono font-semibold text-amber-300 tabular-nums">
                    PKR {monthlySavingsVsSolo.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onUseCostInPost(perPersonCost)}
              className="mt-6 w-full min-h-[48px] px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Use PKR {perPersonCost} in Ride Post</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
