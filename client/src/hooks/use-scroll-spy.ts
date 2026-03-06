import { useState, useEffect } from 'react';

/**
 * Hook to determine which section of the page is currently in view
 * Perfect for Awwwards-style active navbar highlighting
 */
export function useScrollSpy(sectionIds: string[], offset: number = 300) {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is above the offset threshold
          if (rect.top <= offset && rect.bottom >= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
}
