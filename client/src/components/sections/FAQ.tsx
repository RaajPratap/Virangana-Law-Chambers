import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { RevealLine } from '../animations/RevealLine';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How much does a legal consultation cost at your Jhansi office?',
    answer: 'We offer an initial 30-minute consultation at no charge for new clients. For detailed case assessments, our consultation fees range from ₹1,000 to ₹5,000 depending on the complexity of the matter. Corporate and high-value civil cases may have different fee structures. We believe in transparent pricing and will always discuss fees upfront.',
    category: 'Costs'
  },
  {
    question: 'What is the typical timeline for resolving a civil case in Jhansi courts?',
    answer: 'Civil case timelines vary significantly based on case complexity and court backlog. Simple cases like money recovery suits may resolve in 6-12 months, while complex property disputes can take 2-5 years. We provide realistic timeline estimates after reviewing your specific case and continuously update you on progress. Our firm focuses on efficient case management to minimize delays.',
    category: 'Timeline'
  },
  {
    question: 'Do you handle cases outside of Jhansi and Uttar Pradesh?',
    answer: 'Yes, we handle cases across Uttar Pradesh, Madhya Pradesh (Datia, Tikamgarh, Chhatarpur), and can represent clients in Delhi High Court and Supreme Court. We have a network of associate lawyers in major cities and can coordinate multi-jurisdictional matters. For cases outside our immediate area, we offer video consultations to accommodate clients.',
    category: 'Services'
  },
  {
    question: 'What documents should I bring for my first meeting regarding a property dispute?',
    answer: 'Please bring: (1) Property ownership documents (sale deed, gift deed, will, etc.), (2) Revenue records (Khatauni, Khasra), (3) Mutation records, (4) Any existing court orders or notices, (5) Identity and address proof, (6) Correspondence with the opposing party. Having organized documents helps us provide accurate advice from the first meeting.',
    category: 'Process'
  },
  {
    question: 'Can I pay legal fees in installments?',
    answer: 'Yes, we understand that legal expenses can be significant. For most cases, we offer flexible payment plans. Typically, we require an initial retainer (advance), with the balance payable in monthly installments over the case duration. For eligible clients, we also offer pro bono or reduced-fee services for matters involving social justice or public interest.',
    category: 'Costs'
  },
  {
    question: 'How often will I receive updates about my case?',
    answer: 'We provide regular case updates every 2 weeks for active matters, and monthly for cases in waiting periods. You will also receive immediate notifications for any significant developments. Our client portal allows you to track case status 24/7. Additionally, you can schedule appointments anytime to discuss case progress with your assigned attorney.',
    category: 'Process'
  },
  {
    question: 'What are your office hours and do you offer weekend appointments?',
    answer: 'Our Jhansi office is open Monday to Saturday, 10:00 AM to 6:00 PM. We understand that legal matters can be urgent, so we offer pre-scheduled weekend appointments on Sundays from 11:00 AM to 3:00 PM for urgent consultations. Video consultations are available outside office hours for clients who cannot visit in person.',
    category: 'Services'
  },
  {
    question: 'Do you handle Legal Aid cases for clients who cannot afford private representation?',
    answer: 'Yes, we actively participate in the Legal Aid program and handle cases referred by the District Legal Services Authority (DLSA), Jhansi. If you qualify under the Legal Services Authorities Act, we can represent you free of cost or at nominal charges. We also take up pro bono cases involving women, children, and marginalized communities on a case-by-case basis.',
    category: 'Services'
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];
  
  const filteredFaqs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  return (
    <section id="faq" className="section-padding bg-surface">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">
            Common Questions
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Find answers to common questions about our legal services, process, and fees
          </p>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-secondary hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </AnimatedSection>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {filteredFaqs.map((faq, index) => (
            <AnimatedSection key={index} delay={index * 0.05}>
              <div className="mb-4">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className={`w-full text-left p-4 rounded-lg flex items-center justify-between transition-all ${
                    openIndex === index 
                      ? 'bg-white shadow-md' 
                      : 'bg-white/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 ${openIndex === index ? 'text-accent' : 'text-text-secondary'}`} />
                    <span className={`font-medium ${openIndex === index ? 'text-primary' : 'text-text-secondary'}`}>
                      {faq.question}
                    </span>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-accent flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-text-secondary flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="p-4 bg-white border-t border-border/50 rounded-b-lg">
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                    <span className="inline-block mt-3 px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {faq.category}
                    </span>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Still have questions */}
        <AnimatedSection className="mt-12 text-center">
          <p className="text-text-secondary mb-4">Still have questions?</p>
          <a href="#contact" className="btn-primary">
            Contact Us for More Information
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};
