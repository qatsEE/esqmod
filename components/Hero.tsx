export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          // !!! TUTAJ JEST LOKALIZACJA ZDJĘCIA TŁA !!!
          // Aby zmienić zdjęcie, podmień link w nawiasie url(...)
          // Możesz tu wpisać adres internetowy (https://...) lub ścieżkę do pliku (np. '/image.png')
          backgroundImage: 'url(https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=2574&auto=format&fit=crop)',
        }}
      ></div>

      {/* Gradient Overlay - Reduced opacity so the image is visible under the text */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/80"></div>

      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCAzLjk5OS00SDQ0djRoLTR2NGgtNHYtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        <div className="mb-6">
          <span className="text-amber-500 text-sm tracking-[0.3em] font-light uppercase">Handcrafted Excellence</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-tight">
          Seiko Datejust
          <span className="block text-amber-500 font-serif italic mt-2">Modifications</span>
        </h1>

        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light drop-shadow-md">
          Meticulously crafted timepieces combining Seiko's legendary reliability
          with iconic Datejust aesthetics. Each watch is individually assembled
          to perfection.
        </p>

        <a
          href="#collection"
          className="inline-block bg-amber-500 text-black px-10 py-4 text-sm tracking-widest hover:bg-white transition-all duration-300 transform hover:scale-105 font-medium"
        >
          EXPLORE COLLECTION
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-amber-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}