import { Quote, Star } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { StaggerContainer } from '../animations/StaggerContainer';
import { RevealLine } from '../animations/RevealLine';

interface Testimonial {
  name: string;
  location: string;
  caseType: string;
  testimonial: string;
  rating: number;
  result: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Ramesh Kumar Agrawal',
    location: 'Jhansi, UP',
    caseType: 'Property Dispute',
    testimonial: 'After a 5-year legal battle with my relatives over ancestral property, Adv. Rajesh Sharma helped me secure my rightful share. His knowledge of UP property laws and dedication to my case was exceptional. The case was resolved in my favor within 18 months of him taking over.',
    rating: 5,
    result: 'Won Property Case',
    date: 'December 2023'
  },
  {
    name: 'Sunita Devi Sharma',
    location: 'Orchha, MP',
    caseType: 'Divorce & Custody',
    testimonial: 'During the most difficult time of my life, Adv. Priya Gupta provided not just legal expertise but also emotional support. She secured full custody of my children and a fair maintenance settlement. Her compassionate approach made all the difference.',
    rating: 5,
    result: 'Custody Granted',
    date: 'November 2023'
  },
  {
    name: 'Mahesh Singh Yadav',
    location: 'Datia, MP',
    caseType: 'Criminal Defense',
    testimonial: 'I was falsely accused in a fraud case that threatened my business and reputation. Adv. Vikram Chauhan proved my innocence through meticulous evidence gathering. His understanding of cyber laws and criminal procedure saved my career.',
    rating: 5,
    result: 'Full Acquittal',
    date: 'October 2023'
  },
  {
    name: 'Kavita Mishra',
    location: 'Jhansi, UP',
    caseType: 'RERA Complaint',
    testimonial: 'When our builder delayed possession by 3 years, we were hopeless. Virangana Law Chambers filed a RERA complaint and secured compensation of ₹8 lakhs plus interest for our entire group of 25 buyers. Highly professional service.',
    rating: 5,
    result: '₹8L+ Compensation',
    date: 'September 2023'
  },
  {
    name: 'Dr. Amit Khanna',
    location: 'Lalitpur, UP',
    caseType: 'Medical Negligence',
    testimonial: 'When my wife suffered due to hospital negligence, this firm helped us file a successful case. They arranged expert medical witnesses and secured a compensation of ₹15 lakhs. Their network of professionals across UP is truly impressive.',
    rating: 5,
    result: '₹15L Compensation',
    date: 'August 2023'
  },
  {
    name: 'Surendra Pratap',
    location: 'Jhansi Cantonment',
    caseType: 'Land Acquisition',
    testimonial: 'The government was acquiring our agricultural land for a highway project. The initial compensation offer was unfair. Thanks to this firm, we received 3x the original compensation amount. They represented 40 farmers from our village.',
    rating: 5,
    result: '3x Compensation',
    date: 'July 2023'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">
            Client Stories
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Real stories from real clients across Jhansi and neighboring regions who trusted us with their legal matters
          </p>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card relative">
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                "{testimonial.testimonial}"
              </p>
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-heading font-semibold text-primary text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-text-secondary">{testimonial.location}</p>
                  </div>
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                    {testimonial.result}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span className="bg-surface px-2 py-1 rounded">{testimonial.caseType}</span>
                  <span>{testimonial.date}</span>
                </div>
              </div>
            </div>
          ))}
        </StaggerContainer>

        <AnimatedSection className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-surface px-6 py-3 rounded-lg">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-heading font-semibold text-primary text-lg">4.9</span>
            </div>
            <div className="text-left">
              <p className="text-sm text-primary font-medium">Average Rating</p>
              <p className="text-xs text-text-secondary">Based on 200+ client reviews</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
