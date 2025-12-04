export default function HeroSection() {
  return (
    <section className="w-full bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4">
        
        <h1 className="text-3xl md:text-4xl font-bold">
          Build Ideas That Shape The Future
        </h1>

        <p className="text-gray-600 text-sm md:text-base max-w-xl">
          Pinak Idea Lab Private Limited helps you turn your concepts into scalable, real-world products with modern tech and innovation.
        </p>

        <button className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-md text-sm md:text-base hover:bg-blue-700 transition">
          Get Started
        </button>

        <img
          src="https://internshala-uploads.internshala.com/logo%2F602b5a489f1f51613453896.png.webp"
          alt="Hero Visual"
          className="mt-6 w-40 h-40 object-contain md:w-56 md:h-56"
        />
      </div>
    </section>
  );
}
