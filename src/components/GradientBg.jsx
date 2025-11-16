export const GradientBackground = ({ 
  children,
  variant = 'fire'
}) => {
  const gradients = {
    sunset: 'bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600',
    ocean: 'bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-600',
    forest: 'bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600',
    cosmic: 'bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700',
    fire: 'bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500'
  };

  return (
    <div className={`min-h-screen ${gradients[variant]} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

