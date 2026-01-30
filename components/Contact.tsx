import { Mail, MessageSquare, Clock, Star } from 'lucide-react';

export function Contact() {
  const testimonials = [
    {
      name: 'Michał Kowalski',
      role: 'Kolekcjoner Zegarków',
      text: 'Niesamowita jakość wykonania. Mój Datejust od ESQMODS to prawdziwe dzieło sztuki. Precyzja i dbałość o detale są na najwyższym poziomie.',
      rating: 5,
    },
    {
      name: 'Piotr Nowak',
      role: 'Entuzjasta Seiko',
      text: 'Przerosło moje oczekiwania. Jakość jest wyjątkowa, a proces realizacji był bardzo przejrzysty. Gorąco polecam każdemu miłośnikowi zegarków.',
      rating: 5,
    },
    {
      name: 'Dawid Wiśniewski',
      role: 'Zegarmistrz',
      text: 'Wybitna praca. Każdy element jest starannie dobrany i złożony z precyzją. To prawdziwe zegarmistrzowskie rzemiosło.',
      rating: 5,
    },
    {
      name: 'Robert Kamiński',
      role: 'Kolekcjoner',
      text: 'Poziom personalizacji jest niesamowity. Mój zegarek czuje się całkowicie unikalny i osobisty. Wart każdej złotówki.',
      rating: 5,
    },
    {
      name: 'Aleksander Mazur',
      role: 'Miłośnik Zegarków',
      text: 'Responsywni, profesjonalni i dostarczają doskonałość. Szybka realizacja bez kompromisów na jakości. Pięć gwiazdek!',
      rating: 5,
    },
    {
      name: 'Krzysztof Krawczyk',
      role: 'Entuzjasta Luksusu',
      text: 'Dbałość o szczegóły jest fenomenalna. Mój ESQMODS Datejust przyciąga wzrok za każdym razem, gdy go noszę.',
      rating: 5,
    },
    {
      name: 'Tomasz Jasiński',
      role: 'Klient',
      text: 'Długo szukałem idealnego moda Seiko i w końcu trafiłem tutaj. Kontakt świetny, a zegarek na żywo wygląda jeszcze lepiej niż na zdjęciach.',
      rating: 5,
    },
    {
      name: 'Marcin Wójcik',
      role: 'Pasjonat Mody',
      text: 'Zegarek idealnie pasuje do garnituru, jak i do codziennego stroju. Jakość bransolety Jubilee jest rewelacyjna, bardzo wygodna.',
      rating: 5,
    },
    {
      name: 'Adam Szymański',
      role: 'Zbieracz',
      text: 'Mechanizm NH35 chodzi jak marzenie. Cieszę się, że zdecydowałem się na szafirowe szkło. Wygląda bardzo profesjonalnie.',
      rating: 5,
    },
    {
      name: 'Jakub Dąbrowski',
      role: 'Fan marki',
      text: 'To już mój drugi zegarek od ESQMODS i na pewno nie ostatni. Solidne wykonanie i świetny design. Polecam z czystym sumieniem.',
      rating: 5,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-sm tracking-[0.3em] font-light">CONTACT & TESTIMONIALS</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">
              Get In Touch
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Connect with us to create your perfect Datejust modification
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <a href="mailto:contact@esqmods.com" className="group text-center p-8 border border-gray-800 hover:border-amber-500/50 transition-all duration-300 hover:bg-amber-500/5">
              <Mail className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h3 className="text-white font-light mb-2">Email</h3>
              <p className="text-gray-400 text-sm group-hover:text-amber-500 transition-colors">contact@esqmods.com</p>
            </a>

            <a href="https://instagram.com/esqmods" target="_blank" rel="noopener noreferrer" className="group text-center p-8 border border-gray-800 hover:border-amber-500/50 transition-all duration-300 hover:bg-amber-500/5">
              <MessageSquare className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h3 className="text-white font-light mb-2">Instagram</h3>
              <p className="text-gray-400 text-sm group-hover:text-amber-500 transition-colors">@esqmods</p>
            </a>

            <div className="text-center p-8 border border-gray-800 hover:border-amber-500/50 transition-colors">
              <Clock className="w-8 h-8 text-amber-500 mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-white font-light mb-2">Response Time</h3>
              <p className="text-gray-400 text-sm">Within 24 hours</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-light text-white mb-12 text-center">Co Mówią Nasi Klienci</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-5 hover:border-amber-500/30 transition-colors flex flex-col h-full"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-xs leading-relaxed mb-4 italic flex-1">
                    "{testimonial.text}"
                  </p>
                  <div className="mt-auto">
                    <p className="text-white font-light text-sm">{testimonial.name}</p>
                    <p className="text-amber-500 text-[10px] tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}