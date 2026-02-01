import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Scale } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    
    if (!prefersReducedMotion.matches) {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      
      if (headlineRef.current) {
        tl.from(headlineRef.current, { y: 30, opacity: 0, duration: 0.8 });
      }
      
      if (subtextRef.current) {
        tl.from(subtextRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.6");
      }
      
      if (ctaRef.current) {
        tl.from(ctaRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.6");
      }
    }
  }, []);

  return (
    <section 
      ref={heroRef}
      className="min-h-screen flex items-center justify-center pt-20 pb-24 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-surface/50 rounded-full blur-3xl" />
      </div>
      
      <div className="container-narrow text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-8">
          <Scale className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Established 2015</span>
        </div>
        
        <h1 
          ref={headlineRef}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-8 "
        >
          Modern Legal Solutions <br /> for a Digital World
        </h1>
        
        <p 
          ref={subtextRef}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Virangana Law Chambers combines traditional legal expertise with modern technology 
          to deliver exceptional results for individuals and businesses.
        </p>
        
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center w-4/5 mx-auto">
          <a href="#contact" className="btn-primary group">
            Schedule a Consultation
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#practice-areas" className="btn-secondary">
            View Practice Areas
          </a>
        </div>
        
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
              9+
            </div>
            <div className="text-text-secondary text-sm">Years of Excellence</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
              1000+
            </div>
            <div className="text-text-secondary text-sm">Cases Resolved</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
              98%
            </div>
            <div className="text-text-secondary text-sm">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};
