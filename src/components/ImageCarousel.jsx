import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const ImageCarousel = () => {
  const carouselRef = useRef(null);
  const containerRef = useRef(null);
  const draggableRef = useRef(null);
  const autoPlayRef = useRef(null);
  const isDraggingRef = useRef(false);
  const wrapRef = useRef(null);

  // Carousel items - using placeholder images
  const items = [
    {
      id: 1,
      title: "Slide 1",
      bg: "bg-gradient-to-br from-purple-500 to-pink-500",
    },
    {
      id: 2,
      title: "Slide 2",
      bg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      title: "Slide 3",
      bg: "bg-gradient-to-br from-green-500 to-emerald-500",
    },
    {
      id: 4,
      title: "Slide 4",
      bg: "bg-gradient-to-br from-orange-500 to-red-500",
    },
    {
      id: 5,
      title: "Slide 5",
      bg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    },
  ];

  // Triple the items for seamless loop
  const tripleItems = [...items, ...items, ...items];

  useEffect(() => {
    const carousel = carouselRef.current;
    const container = containerRef.current;

    if (!carousel || !container) return;

    const getItemWidth = () => {
      return carousel.children[0].offsetWidth;
    };

    const getTotalWidth = () => {
      return getItemWidth() * items.length;
    };

    // Start at the middle set
    gsap.set(carousel, { x: -getTotalWidth() });

    const wrap = (value) => {
      const totalWidth = getTotalWidth();
      const minX = -totalWidth * 2;
      const maxX = 0;
      const rangeWidth = maxX - minX;

      return ((value - minX) % rangeWidth) + minX;
    };

    // Setup draggable
    draggableRef.current = Draggable.create(carousel, {
      type: "x",
      inertia: true,
      onDrag: function () {
        wrapPosition();
      },
      onDragStart: () => {
        isDraggingRef.current = true;
        stopAutoPlay();
      },
      onDragEnd: function () {
        isDraggingRef.current = false;
        wrapPosition();
        setTimeout(() => startAutoPlay(), 100);
      },
      onThrowUpdate: function () {
        wrapPosition();
      },
    })[0];

    const wrapPosition = () => {
      const x = gsap.getProperty(carousel, "x");
      const totalWidth = getTotalWidth();

      // If we've scrolled past the right boundary of the middle section
      if (x > -totalWidth) {
        const newX = x - totalWidth;
        gsap.set(carousel, { x: newX });
        if (draggableRef.current) {
          draggableRef.current.update();
        }
      }

      // If we've scrolled past the left boundary of the middle section
      if (x < -totalWidth * 2) {
        const newX = x + totalWidth;
        gsap.set(carousel, { x: newX });
        if (draggableRef.current) {
          draggableRef.current.update();
        }
      }
    };

    const startAutoPlay = () => {
      stopAutoPlay();

      const animate = () => {
        const currentX = gsap.getProperty(carousel, "x");
        const itemWidth = getItemWidth();
        const targetX = currentX - itemWidth;

        autoPlayRef.current = gsap.to(carousel, {
          x: targetX,
          duration: 3,
          ease: "none",
          onUpdate: wrapPosition,
          onComplete: () => {
            if (!isDraggingRef.current) {
              animate();
            }
          },
        });
      };

      animate();
    };

    const stopAutoPlay = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current.kill();
      }
    };

    startAutoPlay();

    // Handle resize
    const handleResize = () => {
      const totalWidth = getTotalWidth();
      const currentX = gsap.getProperty(carousel, "x");

      // Recalculate position after resize to maintain relative position
      const currentIndex = Math.round(Math.abs(currentX) / getItemWidth());
      const newX = -currentIndex * getItemWidth();

      gsap.set(carousel, { x: newX });

      if (draggableRef.current) {
        draggableRef.current.update();
      }

      if (!isDraggingRef.current) {
        stopAutoPlay();
        startAutoPlay();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      stopAutoPlay();
      if (draggableRef.current) {
        draggableRef.current.kill();
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        <h1 className="text-white text-3xl md:text-4xl font-bold text-center mb-8">
          Seamless Auto-Play Carousel
        </h1>

        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-2xl shadow-2xl cursor-grab active:cursor-grabbing"
        >
          <div ref={carouselRef} className="flex">
            {tripleItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-2 md:px-3"
              >
                <div
                  className={`${item.bg} rounded-xl h-64 md:h-80 lg:h-96 flex flex-col items-center justify-center text-white shadow-lg`}
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-4xl md:text-5xl font-bold">
                      {item.id}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base mt-2 opacity-90">
                    Drag or let it auto-play
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 text-gray-400 text-sm md:text-base">
          <p>🖱️ Drag left or right to control • ⏸️ Auto-plays when idle</p>
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;
