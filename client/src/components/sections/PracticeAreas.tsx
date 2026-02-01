import { Scale, Shield, Building2, FileText, HeartHandshake, Gavel, Landmark, Briefcase } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { StaggerContainer } from '../animations/StaggerContainer';
import { RevealLine } from '../animations/RevealLine';

const practiceAreas = [
  {
    icon: Scale,
    title: 'Family Law',
    description: 'Divorce, child custody, adoption, and family disputes handled with sensitivity and care.',
    services: ['Divorce Proceedings', 'Child Custody', 'Adoption', 'Domestic Violence'],
    stats: '500+ families helped'
  },
  {
    icon: Shield,
    title: 'Criminal Defense',
    description: 'Vigorous defense for all criminal matters from minor offenses to serious felonies.',
    services: ['Bail Applications', 'Criminal Appeals', 'White Collar Crime', 'Cyber Crime'],
    stats: '95% success rate'
  },
  {
    icon: Building2,
    title: 'Corporate Law',
    description: 'Complete business legal solutions from startup formation to complex transactions.',
    services: ['Company Registration', 'Contract Drafting', 'M&A', 'Compliance'],
    stats: '300+ businesses served'
  },
  // {
  //   icon: FileText,
  //   title: 'Real Estate',
  //   description: 'Expert guidance in property transactions, disputes, and RERA matters.',
  //   services: ['Property Registration', 'RERA Compliance', 'Title Verification', 'Lease Agreements'],
  //   stats: '₹50Cr+ transactions'
  // },
  // {
  //   icon: HeartHandshake,
  //   title: 'Personal Injury',
  //   description: 'Fighting for fair compensation in motor accidents and medical negligence cases.',
  //   services: ['Motor Accident Claims', 'Medical Negligence', 'Workplace Injury', 'Insurance Claims'],
  //   stats: '₹10Cr+ recovered'
  // },
  {
    icon: Gavel,
    title: 'Employment Law',
    description: 'Protecting rights of employees and employers in workplace disputes.',
    services: ['Wrongful Termination', 'Sexual Harassment', 'Wage Disputes', 'PF/ESI Matters'],
    stats: '200+ cases resolved'
  },
  // {
  //   icon: Landmark,
  //   title: 'Civil Litigation',
  //   description: 'Comprehensive civil legal services including property and contract disputes.',
  //   services: ['Property Disputes', 'Money Recovery', 'Specific Performance', 'Injunctions'],
  //   stats: '800+ civil cases'
  // },
  // {
  //   icon: Briefcase,
  //   title: 'Estate Planning',
  //   description: 'Securing your legacy through wills, trusts, and succession planning.',
  //   services: ['Will Drafting', 'Trust Formation', 'Probate', 'Asset Protection'],
  //   stats: '400+ estate plans'
  // }
];

export const PracticeAreas: React.FC = () => {
  return (
    <section id="practice-areas" className="section-padding bg-surface">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">
            Our Expertise
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">
            Practice Areas
          </h2>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div 
                key={index}
                className="card group cursor-pointer transition-all duration-200 hover:border-primary hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-200">
                  <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                  {area.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {area.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {area.services.slice(0, 4).map((service, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-text-secondary">
                      <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                      {service}
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-primary font-medium">
                    {area.stats}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <AnimatedSection className="mt-16 text-center">
          <a href="#contact" className="btn-primary">
            Schedule Free Consultation
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};
