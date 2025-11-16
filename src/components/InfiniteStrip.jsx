export const InfiniteStrip = ({ items = [], speed = 5 }) => {
  const defaultItems =
    items.length > 0
      ? items
      : [
          "React",
          "TypeScript",
          "Tailwind",
          "GSAP",
          "Next.js",
          "Node.js",
          "MongoDB",
          "Express",
        ];

  // Duplicate 2× only
  const duplicatedItems = [...defaultItems, ...defaultItems];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">3. Infinite Strip</h2>

      <div className="relative overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 py-8 rounded-lg">
        <div className="flex animate-scroll">
          {duplicatedItems.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 text-white text-2xl md:text-4xl font-bold whitespace-nowrap"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll ${speed}s linear infinite;
        }
      `}</style>
    </div>
  );
};
