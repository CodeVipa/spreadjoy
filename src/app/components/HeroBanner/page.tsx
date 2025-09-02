// components/HeroBanner/page.tsx
export default function HeroBanner({ title, subtitle, ctaText, ctaLink }) {
  return (
  <>
  <div className="flex justify-between items-center">
        <div className="flex flex-col justify-center  h-full px-8 py-12 text-left">
      <h1 className="text-4xl md:text-5xl font-sans text-white mb-4 drop-shadow-lg">
        {title}
      </h1>
      <p className="text-lg md:text-xl text-gray-100 mb-6 max-w-xl">
        {subtitle}
      </p>
      <a
        href={ctaLink}
        className="flex justify-center items-center bg-green bg-gradient-to-b from-green-800 to-gray-300 text-white-800 font-sans px-6 py-4 w-3/4 rounded-xl shadow-md hover:bg-gray-200 transition"
      >
        {ctaText}
      </a>
    </div>
  </div>
  
  </>
  );
}
