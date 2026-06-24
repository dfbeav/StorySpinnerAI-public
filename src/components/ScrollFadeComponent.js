import React, { useEffect, useRef, useState } from 'react';

const ScrollFadeComponent = ({ children, delayTime, id, styles, additionalClasses }) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationPlayed, setAnimationPlayed] = useState(false);

  id = id ? id : '';
  styles = styles ? styles : {};
  additionalClasses = additionalClasses ? additionalClasses : '';

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animationPlayed) {
          setIsVisible(true);
          setAnimationPlayed(true);
        } else if (!entry.isIntersecting && animationPlayed) {
          setIsVisible(false);
        }
      });
    }, {
      rootMargin: "0px 0px 10% 0px" // This can be adjusted to control when the intersection triggers
    });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    }
  }, []);


  let className = isVisible ? additionalClasses + ' fade-in-bottom ' : '';

  if (delayTime) {
    className += `delay-animation-${delayTime}`;
  }

  return <div id={id} ref={elementRef} className={className} style={styles}>{children}</div>;
}

export default ScrollFadeComponent;
