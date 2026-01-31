import { Scale, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, ArrowUp, MessageSquare, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectHasQueries, selectQueryCount } from '../../store/queriesSlice';
import config from '../../utils/config';

const practiceAreas = [
  'Family Law',
  'Criminal Defense',
  'Corporate Law',
  'Real Estate',
  'Civil Litigation',
  'Employment Law'
];

const quickLinks = [
  { label: 'About Us', href: '#team' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Case Results', href: '#case-results' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' }
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Disclaimer', href: '#' },
  { label: 'Client Portal', href: '/my-queries', isRoute: true }
];

export const Footer: React.FC = () => {
  const hasQueries = useAppSelector(selectHasQueries);
  const queryCount = useAppSelector(selectQueryCount);
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-heading font-semibold text-lg">Virangana Law</p>
                <p className="text-xs text-white/60">Chambers</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Providing exceptional legal services to individuals and businesses in Jhansi and surrounding regions since 2015.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a 
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href={config.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                    className="text-white/70 text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Practice Areas</h4>
            <ul className="space-y-2">
              {practiceAreas.map((area) => (
                <li key={area}>
                  <a
                    href="#practice-areas"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('#practice-areas'); }}
                    className="text-white/70 text-sm hover:text-accent transition-colors"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-white/70 text-sm">{config.contact.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a 
                  href={`tel:${config.contact.phone.replace(/\s/g, '')}`}
                  className="text-white/70 text-sm hover:text-accent transition-colors"
                >
                  {config.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a 
                  href={`mailto:${config.contact.email}`}
                  className="text-white/70 text-sm hover:text-accent transition-colors"
                >
                  {config.contact.email}
                </a>
              </div>
            </div>

            {/* My Queries Button (Conditional) */}
            {hasQueries && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <button
                  onClick={() => navigate('/my-queries')}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">My Queries</span>
                  </div>
                  {queryCount > 0 && (
                    <span className="px-2 py-0.5 bg-accent text-white text-xs rounded-full">
                      {queryCount}
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
              <span className="text-white/50">
                © {new Date().getFullYear()} Virangana Law Chambers. All rights reserved.
              </span>
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { 
                    if (link.isRoute) {
                      e.preventDefault(); 
                      navigate(link.href);
                    } else if (link.href.startsWith('#')) {
                      e.preventDefault(); 
                      handleLinkClick(link.href); 
                    }
                  }}
                  className="text-white/50 hover:text-accent transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {link.label}
                  {link.label === 'Client Portal' && <ExternalLink className="w-3 h-3" />}
                </a>
              ))}
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-white/50 hover:text-accent transition-colors text-sm"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
