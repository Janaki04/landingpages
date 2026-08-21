import React, { useState } from 'react';
import { Check, Sparkles, X, ArrowRight } from 'lucide-react';

const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter Plan',
    monthlyPrice: 29,
    annualPrice: 24,
    showPeriod: true,
    target: 'This package is suitable for teams 1-15 people.',
    features: [
      '10 GB Dedicated Hosting Free',
      'Best for Developers, Freelancers',
      '1 Year Support'
    ],
    buttonText: 'Read More',
    highlighted: false
  },
  {
    id: 'basic',
    name: 'Basic Plan',
    monthlyPrice: 79,
    annualPrice: 65,
    showPeriod: true,
    target: 'This package is suitable for teams 1-50 people.',
    features: [
      '15 GB Dedicated Hosting Free',
      'Best for Developers, Freelancers',
      '5 Year Support',
      'Free Custom Domain',
      'Basic Statistics'
    ],
    buttonText: 'Buy Now',
    highlighted: true
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    monthlyPrice: 129,
    annualPrice: 109,
    showPeriod: false, 
    target: 'This package is suitable for teams 1-100 people.',
    features: [
      '20 GB Dedicated Hosting Free',
      'Best for Developers, Freelancers',
      'Unlimited Support',
      'Free Custom Domain',
      'Full Statistics'
    ],
    buttonText: 'Read More',
    highlighted: false
  }
];

export default function PricingFeaturesSection() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeCard, setActiveCard] = useState('basic');

  return (
    <section className="min-h-screen bg-[#fafbfc] text-[#181824] py-20 px-6 sm:px-10 lg:px-16 selection:bg-indigo-100 selection:text-indigo-600 font-outfit">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#151329] tracking-tight">
            Our Exclusive Features
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus
            nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
          </p>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`text-xs font-semibold px-3 py-1 rounded-full transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-indigo-100 text-[#7a67ff]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`text-xs font-semibold px-3 py-1 rounded-full transition-all flex items-center gap-1 ${
                billingCycle === 'annual'
                  ? 'bg-indigo-100 text-[#7a67ff]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Annual <span className="text-[10px] bg-rose-100 text-rose-500 font-bold px-1.5 py-0.2 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 xl:gap-8 items-stretch max-w-6xl mx-auto">
          {pricingPlans.map((plan) => {
            const isFeatured = activeCard === plan.id;
            const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                onClick={() => setActiveCard(plan.id)}
                className={`rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 cursor-pointer relative ${
                  isFeatured
                    ? 'bg-[#9887ff] text-white shadow-[0_20px_45px_rgba(152,135,255,0.38)] md:-translate-y-2.5 z-10'
                    : 'bg-white text-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.03)] border border-gray-100/90 hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1'
                }`}
              >
                <div>
                  <h3
                    className={`text-sm font-semibold tracking-wide ${
                      isFeatured ? 'text-white/90' : 'text-gray-800'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span
                      className={`text-4xl sm:text-5xl font-black tracking-tight ${
                        isFeatured ? 'text-white' : 'text-[#151329]'
                      }`}
                    >
                      ${price}
                    </span>
                    {plan.showPeriod && (
                      <span
                        className={`text-sm font-medium ${
                          isFeatured ? 'text-white/80' : 'text-gray-500'
                        }`}
                      >
                        /month
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-xs leading-relaxed mt-4 pb-8 ${
                      isFeatured ? 'text-white/80' : 'text-gray-400'
                    }`}
                  >
                    {plan.target}
                  </p>

                  <div className="space-y-4 pt-1">
                    <h4
                      className={`text-sm font-bold tracking-tight ${
                        isFeatured ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      What's included:
                    </h4>

                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className={`text-xs leading-relaxed font-medium transition-colors ${
                            isFeatured ? 'text-white/90' : 'text-gray-500'
                          }`}
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-10">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlan(plan);
                    }}
                    className={`w-full py-3.5 px-6 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                      isFeatured
                        ? 'bg-white text-[#8975ff] shadow-md hover:bg-gray-50 hover:shadow-lg active:scale-[0.99]'
                        : 'bg-transparent border border-[#cfc4ff] text-[#8e7bff] hover:border-[#8e7bff] hover:bg-indigo-50/40 active:scale-[0.99]'
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {selectedPlan && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8e7bff]">
                Selected Plan
              </span>
              <h3 className="text-xl font-extrabold text-gray-900">{selectedPlan.name}</h3>
              <p className="text-2xl font-black text-gray-900">
                ${billingCycle === 'annual' ? selectedPlan.annualPrice : selectedPlan.monthlyPrice}
                <span className="text-xs font-normal text-gray-500"> /billed {billingCycle}</span>
              </p>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <p className="text-xs font-medium text-gray-500">Includes:</p>
              {selectedPlan.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                alert(`Proceeding to checkout for ${selectedPlan.name}`);
                setSelectedPlan(null);
              }}
              className="w-full py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>Continue to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}