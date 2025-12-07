import { motion, useScroll, useTransform } from "framer-motion";

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  
  // Parallax effects on scroll
  const starsY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const planetsScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

  // Planet configurations: size, orbit radius, speed (seconds per orbit), image path
  // Speed increases with distance - Neptune is slowest
  const planets = [
    { name: "Mercury", size: 40, orbit: 100, speed: 10, image: "/assets/mercury.png" },
    { name: "Venus", size: 55, orbit: 140, speed: 15, image: "/assets/venus.png" },
    { name: "Earth", size: 60, orbit: 180, speed: 20, image: "/assets/earth.png" },
    { name: "Mars", size: 50, orbit: 220, speed:25, image: "/assets/mars.png" },
    { name: "Jupiter", size: 100, orbit: 300, speed: 18, image: "/assets/jupiter.png"},
    { name: "Saturn", size: 90, orbit: 380, speed: 23, image: "/assets/saturn.png"},
    { name: "Uranus", size: 70, orbit: 450, speed: 21, image: "/assets/uranus.png" },
    { name: "Neptune", size: 68, orbit: 510, speed: 27, image: "/assets/neptune.png" },
  ];

  return (
    <section className="fixed inset-0 -z-50 overflow-hidden">
      <div className="relative h-screen">
        {/* Deep space background with stars */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-slate-900"
          style={{ y: starsY }}
        >
          {/* Animated stars */}
          {[...Array(200)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 3 + 1 + "px",
                height: Math.random() * 3 + 1 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </motion.div>

        {/* Solar System Container */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ scale: planetsScale }}
        >
          {/* Sun with splash effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            {/* Animated splash/corona effect */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(251,146,60,0.2) 40%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Outer glow layer */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full"
              style={{
                boxShadow: "0 0 60px 20px rgba(251,191,36,0.5)",
                background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)',
              }}
              animate={{
                boxShadow: [
                  "0 0 60px 20px rgba(251,191,36,0.5)",
                  "0 0 80px 30px rgba(251,191,36,0.7)",
                  "0 0 60px 20px rgba(251,191,36,0.5)",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Sun image */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-30 h-30 rounded-full overflow-hidden"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <img
                src="/assets/sun.png"
                alt="Sun"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Orbit paths and planets */}
          {planets.map((planet, i) => (
            <div key={planet.name}>
              {/* Orbit path */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full pointer-events-none"
                style={{
                  width: planet.orbit * 2,
                  height: planet.orbit * 2,
                }}
              />
              
              {/* Rotating orbit container - THIS creates the circular motion */}
              <motion.div
                className="absolute top-1/2 left-1/2"
                style={{
                  width: 0,
                  height: 0,
                }}
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: planet.speed,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {/* Planet positioned at orbit distance */}
                <div
                  style={{
                    position: 'absolute',
                    left: planet.orbit,
                    top: 0,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* Counter-rotate to keep planet upright */}
                  <motion.div
                    style={{
                      width: planet.size,
                      height: planet.size,
                    }}
                    animate={{
                      rotate: [0, -360],
                    }}
                    transition={{
                      duration: planet.speed,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <motion.div
                      className="relative w-full h-full"
                      whileHover={{ scale: 1.3 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Planet image */}
                      <img
                        src={planet.image}
                        alt={planet.name}
                        className="w-full h-full object-contain pointer-events-none select-none"
                        style={{
                          filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))',
                        }}
                        draggable="false"
                      />
                      
                      {/* Saturn's ring */}
                      {planet.hasRing && (
                        <div 
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-yellow-600/40 rounded-full pointer-events-none"
                          style={{
                            width: planet.size * 1.8,
                            height: planet.size * 1.8,
                          }}
                        />
                      )}
                      
                      {/* Planet name */}
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white text-xs font-semibold whitespace-nowrap bg-black/50 px-2 py-1 rounded">
                        {planet.name}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* Nebula/cosmic dust effects */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -40, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />

        {/* Dark vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/80 pointer-events-none" />
      </div>
    </section>
  );
};

export default ParallaxBackground;