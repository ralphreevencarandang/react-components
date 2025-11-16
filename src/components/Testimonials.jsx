export const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'John Doe',
      role: 'CEO, TechCorp',
      image: 'https://via.placeholder.com/100',
      text: 'Outstanding service! They delivered beyond our expectations and helped transform our business.'
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'Designer, CreativeHub',
      image: 'https://via.placeholder.com/100',
      text: 'Professional, creative, and highly skilled. A pleasure to work with from start to finish.'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      role: 'Founder, StartupXYZ',
      image: 'https://via.placeholder.com/100',
      text: 'Their attention to detail and commitment to quality is unmatched. Highly recommend!'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">7. Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center mb-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h3 className="font-bold text-lg">{testimonial.name}</h3>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-gray-700 italic">"{testimonial.text}"</p>
            <div className="flex mt-4 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

