type HeroProps = {
  title: string;
  subtitle: string;
  ctaText?: string;
};

export default function HeroCentered({
  title,
  subtitle,
  ctaText,
}: HeroProps) {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-4xl md:text-6xl font-bold">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-gray-500">
        {subtitle}
      </p>

      {ctaText && (
        <button className="mt-6 px-6 py-3 rounded-xl bg-white text-black">
          {ctaText}
        </button>
      )}
    </section>
  );
}