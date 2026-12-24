interface HeroBannerProps {
  title: string;
  description: string;
  cta_text: string;
  cta_url: string;
}

export default function HeroBanner({
  title,
  description,
  cta_text,
  cta_url,
}: HeroBannerProps) {
  return (
    <section className="bg-gray-900 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {title}
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8">
          {description}
        </p>

        <a
          href={cta_url}
          className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
        >
          {cta_text}
        </a>

      </div>
    </section>
  );
}