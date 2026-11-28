import { MapPin, Navigation } from 'lucide-react';
import { CAMPUS_AREAS } from '../data/seedRides';
import { RidePost } from '../types/ride';

interface CampusRouteMapProps {
  rides: RidePost[];
  selectedArea: string;
  onSelectArea: (area: string) => void;
}

const HUB_X = 345;
const HUB_Y = 215;

export function CampusRouteMap({
  rides,
  selectedArea,
  onSelectArea,
}: CampusRouteMapProps) {
  const activeRides = rides.filter((r) => !r.reported);

  const areaStats = CAMPUS_AREAS.map((node) => {
    const matching = activeRides.filter(
      (r) => r.area.toLowerCase() === node.name.toLowerCase()
    );
    const drivers = matching.filter((r) => r.type === 'offering' && !r.isFull).length;
    const seekers = matching.filter((r) => r.type === 'requesting').length;
    return {
      ...node,
      total: matching.length,
      drivers,
      seekers,
    };
  });

  const handleTileClick = (areaName: string) => {
    const next = selectedArea === areaName ? 'all' : areaName;
    onSelectArea(next);
  };

  return (
    <section id="campus-map" className="py-12 sm:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Neighborhood Corridors
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Campus Route Map
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Tap any residential sector around campus to filter the Ride Board to active students along that route.
            </p>
          </div>

          {selectedArea !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectArea('all')}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              Show All Areas ({selectedArea} selected)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Illustrated SVG Transit Map */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                <Navigation className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                <span>Interactive Corridor Diagram</span>
              </span>
              <span className="tabular-nums">8 major student localities</span>
            </div>

            <div className="w-full overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-100 dark:border-slate-800/80">
              <svg
                viewBox="0 0 690 430"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Campus commuter route map showing active student rides per neighborhood"
              >
                {/* Subtle concentric distance rings */}
                <circle
                  cx={HUB_X}
                  cy={HUB_Y}
                  r={95}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeDasharray="4 4"
                />
                <circle
                  cx={HUB_X}
                  cy={HUB_Y}
                  r={175}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeDasharray="4 4"
                />

                {/* Corridor routes from each area to campus hub */}
                {areaStats.map((area) => {
                  const isSelected = selectedArea === area.name;
                  const midX = (HUB_X + area.x) / 2 + (area.y - HUB_Y) * 0.12;
                  const midY = (HUB_Y + area.y) / 2 - (area.x - HUB_X) * 0.12;

                  return (
                    <path
                      key={`path-${area.name}`}
                      d={`M ${area.x} ${area.y} Q ${midX} ${midY} ${HUB_X} ${HUB_Y}`}
                      fill="none"
                      strokeWidth={isSelected ? 3.5 : 2}
                      strokeLinecap="round"
                      className={
                        isSelected
                          ? 'stroke-amber-500 dark:stroke-amber-400 transition-all'
                          : area.total > 0
                          ? 'stroke-teal-600/55 dark:stroke-teal-400/45 transition-all'
                          : 'stroke-slate-300 dark:stroke-slate-700'
                      }
                    />
                  );
                })}

                {/* Central Campus Hub */}
                <g transform={`translate(${HUB_X}, ${HUB_Y})`}>
                  <circle
                    r={34}
                    className="fill-teal-700 dark:fill-teal-600"
                  />
                  <circle
                    r={40}
                    fill="none"
                    className="stroke-teal-600/30 dark:stroke-teal-400/30"
                    strokeWidth={2}
                  />
                  <text
                    y={-3}
                    textAnchor="middle"
                    className="fill-white text-[11px] font-bold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    CAMPUS
                  </text>
                  <text
                    y={12}
                    textAnchor="middle"
                    className="fill-teal-100 text-[9px]"
                    style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    HUB
                  </text>
                </g>

                {/* Area Nodes */}
                {areaStats.map((area) => {
                  const isSelected = selectedArea === area.name;
                  return (
                    <g
                      key={area.name}
                      transform={`translate(${area.x}, ${area.y})`}
                      onClick={() => handleTileClick(area.name)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`Filter rides in ${area.name}: ${area.total} active`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleTileClick(area.name);
                        }
                      }}
                    >
                      <rect
                        x={-58}
                        y={-22}
                        width={116}
                        height={44}
                        rx={12}
                        className={
                          isSelected
                            ? 'fill-amber-500 stroke-amber-600 dark:fill-amber-500 dark:stroke-amber-300'
                            : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 group-hover:stroke-teal-600'
                        }
                        strokeWidth={isSelected ? 2 : 1.5}
                      />
                      <text
                        y={-3}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold ${
                          isSelected
                            ? 'fill-slate-950'
                            : 'fill-slate-800 dark:fill-slate-100'
                        }`}
                      >
                        {area.shortLabel}
                      </text>
                      <text
                        y={12}
                        textAnchor="middle"
                        className={`text-[10px] ${
                          isSelected
                            ? 'fill-slate-900'
                            : 'fill-teal-700 dark:fill-teal-400'
                        }`}
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      >
                        {area.total} {area.total === 1 ? 'ride' : 'rides'} · {area.distanceKm}km
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Area Grid Tiles */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {areaStats.map((area) => {
              const isSelected = selectedArea === area.name;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => handleTileClick(area.name)}
                  className={`text-left rounded-2xl border p-4 transition-colors flex flex-col justify-between min-h-[104px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isSelected
                      ? 'border-teal-700 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/50'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-600/50 dark:hover:border-teal-500/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {area.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                        ~{area.distanceKm} km from campus
                      </p>
                    </div>
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        isSelected
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-teal-700 dark:text-teal-400'
                      }`}
                    />
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs tabular-nums">
                    <span className="text-teal-700 dark:text-teal-400 font-medium">
                      {area.drivers} {area.drivers === 1 ? 'driver' : 'drivers'}
                    </span>
                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                      {area.seekers} {area.seekers === 1 ? 'request' : 'requests'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
