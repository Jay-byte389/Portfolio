import React from "react";

export function useLazyImage(ref) {
    React.useEffect(() => {
      if (!ref.current) return;
      if ('loading' in HTMLImageElement.prototype) return;
      const img = ref.current;
      let obs;
      if ('IntersectionObserver' in window) {
        obs = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              img.src = img.dataset.src;
              obs.unobserve(img);
            }
          });
        });
        obs.observe(img);
      } else {
        // fallback: load immediately
        img.src = img.dataset.src;
      }
    }, [ref]);
  }
  