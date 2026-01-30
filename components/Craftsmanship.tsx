import { Settings, Shield, Sparkles, Timer } from 'lucide-react';

const features = [
  {
    icon: Settings,
    title: "Precision Assembly",
    description: "Each component is carefully selected and assembled with meticulous attention to detail"
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous testing ensures every timepiece meets our exacting standards"
  },
  {
    icon: Sparkles,
    title: "Premium Components",
    description: "Only the finest aftermarket parts paired with genuine Seiko movements"
  },
  {
    icon: Timer,
    title: "Timeless Design",
    description: "Classic Datejust aesthetics reimagined with modern refinement"
  }
];

export function Craftsmanship() {
  return (
    <section id="craftsmanship" className="py-24 bg-gradient-to-br from-gray-950 via-black to-gray-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <span className="text-amber-500 text-sm tracking-[0.3em] font-light">THE ART OF WATCHMAKING</span>
              <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">
                Handcrafted
                <span className="block text-amber-500">Perfection</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Every ESQMODS Datejust is a testament to the art of watch modification.
                I personally assemble each timepiece, combining Seiko's legendary NH35
                movement with premium aftermarket components to create a watch that
                rivals luxury originals.
              </p>
              <p className="text-gray-400 leading-relaxed">
                From the fluted bezel to the Jubilee bracelet, every detail is
                considered. The result is a timepiece that not only looks exceptional
                but performs with the reliability Seiko is known for.
              </p>
            </div>

            <div className="relative h-[500px]">
              <img
                src="https://images.pexels.com/photos/1024959/pexels-photo-1024959.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Watchmaking"
                className="absolute inset-0 w-full h-full object-cover border border-gray-800"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-amber-500/30"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-800 mb-6 group-hover:border-amber-500 transition-colors">
                  <feature.icon className="w-8 h-8 text-amber-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-white text-lg font-light mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}