import { MapPin, PhoneCall, ShieldCheck, UserCheck } from 'lucide-react';

export function SafetySection() {
  const tips = [
    {
      icon: PhoneCall,
      title: 'Share trip details with family',
      description:
        'Send the car registration number, driver name, and live WhatsApp location to a family member before leaving.',
    },
    {
      icon: MapPin,
      title: 'Meet at public pickup landmarks',
      description:
        'Choose well-lit main gates, commercial markets, or petrol stations rather than secluded residential lanes.',
    },
    {
      icon: UserCheck,
      title: 'Verify student ID on first ride',
      description:
        'Check each other’s university ID card on day one and keep fare contributions agreed upfront.',
    },
    {
      icon: ShieldCheck,
      title: 'Use Women-only filters when needed',
      description:
        'Female commuters can toggle Women-only rides when posting or browsing for added comfort and peace of mind.',
    },
  ];

  return (
    <section id="safety-tips" className="py-12 sm:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Community Guidelines
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Commute safely together
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tips.map((tip) => {
            const Icon = tip.icon;
            return (
              <div
                key={tip.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-700 dark:text-teal-400 mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                  {tip.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tip.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
