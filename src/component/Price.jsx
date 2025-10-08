import React from 'react';
import { Check } from 'lucide-react'; 


const pricingPlans = [
  {
    name: 'Standard Plan',
    description: 'Ideal for growing institutes seeking comprehensive features.',
    price: '₹X0,000',
    billingCycle: '/month',
    features: [
      'Up to **1,000 students**',
      'Advanced analytics & reporting',
      'Dedicated email & chat support',
      'Custom branding options',
      
    ],
    isPopular: false,
    note: null,
  },
  {
    name: 'Premium Plan',
    description: 'Save more with our annual commitment, ideal for established institutions.',
    price: '₹X,000',
    billingCycle: '/month',
    billedAnnually: 'Billed annually (₹X,000)',
    features: [
      'Up to **5,000 students**',
      'All **Standard Plan** features',
      '**24/7 Phone & priority** support',
      'Unlimited storage & backups', 
    ],
    isPopular: true,
    note: 'Best Value',
  },
];


const PricingCard = ({ plan }) => {
  const {
    name,
    description,
    price,
    billingCycle,
    billedAnnually,
    features,
    isPopular,
    note,
  } = plan;

  const cardClasses = isPopular
    ? 'border-indigo-600 ring-2 ring-indigo-600 shadow-xl'
    : 'border-gray-200';

  const buttonClasses = isPopular
    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
    : 'bg-gray-100 hover:bg-gray-200 text-indigo-600 border border-indigo-600';

  return (
    <div
      className={`relative flex flex-col p-6 mx-auto w-full max-w-sm rounded-lg border-2 bg-white transition-all duration-300 ${cardClasses}`}
    >
      
      {isPopular && note && (
        <div className="absolute top-0 right-0 -mt-px mr-4 transform translate-y-1/2">
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold leading-5 uppercase tracking-wider text-white bg-indigo-600 rounded-full shadow-lg">
            {note}
          </span>
        </div>
      )}

      <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
      <p2 className="text-sm text-gray-500 mb-6">{description}</p2>

     
      <div className="flex items-baseline mb-4">
        <span className="text-4xl font-extrabold tracking-tight text-gray-900">
          {price}
        </span>
        <span className="ml-1 text-xl font-medium text-gray-500">
          {billingCycle}
        </span>
      </div>

      {billedAnnually && (
        <p2 className="text-xs text-gray-500 mb-6">{billedAnnually}</p2>
      )}

     
      <ul className="space-y-4 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
            <span
              className="text-base text-gray-600"
            
              dangerouslySetInnerHTML={{ __html: feature.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }}
            />
          </li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full py-3 rounded-lg text-lg font-medium transition-colors duration-200 ${buttonClasses}`}
      >
        Choose Plan
      </button>
    </div>
  );
};


const Price = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     
        <div className='flex justify-center items-center mb-5 '>
         <h4> Simple Pricing</h4>
        </div>

       
        <h3 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl mb-4">
          Flexible Plans For Every Institute
        </h3>

        
        <p2 className="max-w-3xl mx-auto text-xl text-gray-500 mb-12">
          Affordable packages with enterprise-grade features for institutions of all sizes.
        </p2>

        
        <div className="mt-12 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-10">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Price;