export default function Banner() {
  return (
    <header
      className="h-[70vh] bg-cover bg-center flex items-end p-10 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Netflix Clone
        </h1>

        <p className="max-w-xl mb-6 text-gray-300">
          Watch trending movies, action films, comedy shows,
          and more with a beautiful Netflix-style UI built
          using React and Tailwind CSS.
        </p>

        <div className="flex gap-3">
          <button className="bg-white text-black px-6 py-2 rounded hover:bg-gray-300 transition">
            Play
          </button>

          <button className="bg-gray-700 px-6 py-2 rounded hover:bg-gray-600 transition">
            My List
          </button>
        </div>
      </div>
    </header>
  );
}