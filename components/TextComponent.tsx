interface TextComponentProps {
  title: string;
  description: string;
}

export default function TextComponent({
  title,
  description,
}: TextComponentProps) {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {title}
        </h2>

        <p className="text-lg text-gray-600 leading-relaxed">
          {description}
        </p>

      </div>
    </section>
  );
}