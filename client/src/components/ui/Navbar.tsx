import { useState, useEffect } from 'react';
import { Menu, X, Scale, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectHasQueries, selectQueryCount } from '../../store/queriesSlice';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Our Team', href: '#team' },
  { label: 'Results', href: '#case-results' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const hasQueries = useAppSelector(selectHasQueries);
  const queryCount = useAppSelector(selectQueryCount);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-semibold text-primary text-sm md:text-base leading-tight">
                Virangana Law
              </p>
              <p className="text-[10px] md:text-xs text-text-secondary leading-tight">
                Chambers
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className="text-sm text-text-secondary hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {hasQueries && (
              <button
                onClick={() => navigate('/my-queries')}
                className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-medium"
              >
                <MessageSquare className="w-4 h-4" />
                My Queries
                {queryCount > 0 && (
                  <span className="w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                    {queryCount}
                  </span>
                )}
              </button>
            )}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
              className="btn-primary text-sm"
            >
              Free Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {hasQueries && (
              <button
                onClick={() => navigate('/my-queries')}
                className="flex items-center gap-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                {queryCount > 0 && (
                  <span className="w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center">
                    {queryCount}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-primary"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-border">
            <div className="container-custom py-4">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                    className="px-4 py-3 text-text-secondary hover:text-primary hover:bg-surface rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-border mt-2">
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
                    className="btn-primary w-full text-center block"
                  >
                    Free Consultation
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
