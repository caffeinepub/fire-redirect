import { useEffect, useState } from 'react';

export default function FireBackground() {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/assets/generated/fire-bg.dim_1920x1080.png';
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500"
        style={{
          backgroundImage: imageLoaded ? 'url(/assets/generated/fire-bg.dim_1920x1080.png)' : 'none',
          opacity: imageLoaded ? 1 : 0,
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-fire-dark/80 via-fire-dark/60 to-fire-dark/90" />
      
      {/* Animated fire glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-fire-orange/20 via-transparent to-fire-yellow/10 animate-pulse-glow" />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-fire-dark/80" />
    </div>
  );
}
