import React, { useState } from 'react';

function ProjectImage({ src, fallbackSrc, alt, className }) {
  const [currentSrc, setCurrentSrc] = useState(src);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };

  return <img src={currentSrc} alt={alt} className={className} onError={handleError} />;
}

export default ProjectImage;