import { Trophy, Users, Clock } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { RevealLine } from '../animations/RevealLine';

const caseResults = [
  {
    title: 'Land Acquisition Victory',
    category: 'Civil Litigation',
    description: 'Successfully defended 50+ farmers in land acquisition disputes against government authorities, securing fair compensation.',
    result: '₹5 Crore Compensation',
    duration: '2 years',
    outcome: 'won'
  },
  {
    title: 'Tech Startup Merger',
    category: 'Corporate Law',
    description: 'Facilitated merger between two Jhansi-based tech startups, handling all regulatory approvals and compliance.',
    result: '₹12 Crore Deal',
    duration: '8 months',
    outcome: 'won'
  },
  {
    title: 'Criminal Acquittal',
    category: 'Criminal Defense',
    description: 'Successfully defended a local businessman falsely accused in a fraud case, proving innocence through evidence.',
    result: 'Full Acquittal',
    duration: '14 months',
    outcome: 'won'
  },
  {
    title: 'Child Custody',
    category: 'Family Law',
    description: 'Secured custody rights for a mother in a contentious divorce case, ensuring child welfare.',
    result: 'Custody Granted',
    duration: '10 months',
    outcome: 'won'
  }
];

export const CaseResults: React.FC = () => {
  return (
    <section id="case-results" className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">Track Record</p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">Notable Case Results</h2>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseResults.map((caseItem, index) => (
            <div key={index} className="card border-l-4 border-l-primary hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">{caseItem.category}</span>
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">{caseItem.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">{caseItem.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-text-secondary">Result</p>
                  <p className="font-heading font-semibold text-primary">{caseItem.result}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary">Duration</p>
                  <p className="text-sm text-text-secondary">{caseItem.duration}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
