import React, { useState } from 'react';
import { Check, Settings } from 'lucide-react';

const CustomBuilder: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [config, setConfig] = useState({
    case: 'Stainless Steel',
    bezel: 'Black Ceramic',
    dial: 'Sunburst Blue',
    strap: 'Oyster Bracelet'
  });

  const steps = [
    { name: 'Select Case', options: ['Stainless Steel', 'PVD Black', 'Rose Gold Plated', 'Titanium'], key: 'case' },
    { name: 'Bezel Insert', options: ['Black Ceramic', 'Pepsi (Alum)', 'Batman (Ceramic)', 'Green Ceramic', 'Steel'], key: 'bezel' },
    { name: 'Dial Style', options: ['Sunburst Blue', 'Matte Black', 'Polar White', 'Meteorite (+$100)'], key: 'dial' },
    { name: 'Strap / Bracelet', options: ['Oyster Bracelet', 'Jubilee Bracelet', 'Rubber Strap', 'NATO Strap'], key: 'strap' }
  ];

  const handleSelection = (option: string) => {
    setConfig({ ...config, [steps[activeStep].key]: option });
  };

  return (
    <div className="min-h-screen bg-luxury-900 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-500 tracking-[0.2em] uppercase text-sm font-bold">The Workshop</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-2">Build Your Vision</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Visualizer */}
          <div className="bg-luxury-800 rounded-lg p-8 relative min-h-[500px] flex items-center justify-center border border-gray-800 shadow-2xl">
             {/* Abstract representation of the watch layers */}
             <div className="relative w-80 h-80 rounded-full border-8 border-gray-300 shadow-xl flex items-center justify-center bg-gray-900 overflow-hidden">
                {/* Case */}
                <div className={`absolute inset-0 rounded-full border-[16px] ${
                    config.case.includes('Black') ? 'border-gray-800' : 
                    config.case.includes('Gold') ? 'border-yellow-600' : 'border-gray-300'
                }`}></div>
                
                {/* Bezel */}
                <div className={`absolute inset-4 rounded-full border-[24px] z-10 ${
                    config.bezel.includes('Black') ? 'border-black' :
                    config.bezel.includes('Pepsi') ? 'border-blue-900 border-t-red-900' :
                    config.bezel.includes('Green') ? 'border-green-900' : 'border-gray-400'
                }`}></div>

                {/* Dial */}
                <div className={`absolute inset-12 rounded-full z-20 flex items-center justify-center ${
                    config.dial.includes('Blue') ? 'bg-blue-900' :
                    config.dial.includes('White') ? 'bg-gray-100' :
                    config.dial.includes('Meteorite') ? 'bg-gray-500 bg-opacity-50' : 'bg-black'
                }`}>
                    <span className="text-xs text-gray-400 font-serif tracking-widest mt-12">ESQMODS</span>
                </div>
             </div>

             <div className="absolute bottom-6 right-6 text-right">
                <div className="text-gray-400 text-xs uppercase tracking-widest">Estimated Cost</div>
                <div className="text-3xl text-gold-500 font-mono font-bold">$385.00</div>
             </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col justify-center">
            <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 hide-scrollbar">
                {steps.map((step, idx) => (
                    <div 
                        key={step.name}
                        className={`flex items-center whitespace-nowrap px-4 py-2 rounded-sm cursor-pointer transition-colors ${idx === activeStep ? 'bg-gold-500 text-luxury-900 font-bold' : 'bg-luxury-800 text-gray-500'}`}
                        onClick={() => setActiveStep(idx)}
                    >
                        <span className="mr-2 text-xs opacity-50">0{idx + 1}</span>
                        {step.name}
                    </div>
                ))}
            </div>

            <div className="bg-luxury-800/50 border border-gray-800 p-8 rounded-sm">
                <h3 className="text-xl text-white font-serif mb-6">{steps[activeStep].name} Options</h3>
                <div className="space-y-3">
                    {steps[activeStep].options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => handleSelection(opt)}
                            className={`w-full text-left p-4 rounded-sm border flex justify-between items-center transition-all ${
                                // @ts-ignore
                                config[steps[activeStep].key] === opt
                                ? 'border-gold-500 bg-gold-500/10 text-white'
                                : 'border-gray-700 hover:border-gray-500 text-gray-400'
                            }`}
                        >
                            <span>{opt}</span>
                            {/* @ts-ignore */}
                            {config[steps[activeStep].key] === opt && <Check size={18} className="text-gold-500" />}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="mt-8 flex justify-between">
                <button 
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep(p => p - 1)}
                    className="text-gray-500 hover:text-white disabled:opacity-30 uppercase tracking-widest text-sm"
                >
                    Previous
                </button>
                {activeStep < steps.length - 1 ? (
                    <button 
                    onClick={() => setActiveStep(p => p + 1)}
                    className="bg-white text-luxury-900 px-8 py-3 uppercase tracking-widest font-bold hover:bg-gold-500 transition-colors"
                >
                    Next Step
                </button>
                ) : (
                    <button 
                    className="bg-gold-500 text-luxury-900 px-8 py-3 uppercase tracking-widest font-bold hover:bg-gold-400 transition-colors"
                >
                    Add to Quote
                </button>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomBuilder;