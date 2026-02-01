import { useState } from 'react';
import { Mail, Phone, GraduationCap, Linkedin, Award, Copy } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { StaggerContainer } from '../animations/StaggerContainer';
import { RevealLine } from '../animations/RevealLine';

interface Attorney {
  name: string;
  designation: string;
  education: string;
  experience: string;
  specialization: string[];
  barCouncil: string;
  email: string;
  phone: string;
  image: string;
  awards: string[];
}

const attorneys: Attorney[] = [
  {
    name: 'Adv. Rajesh Kumar Sharma',
    designation: 'Senior Partner & Founder',
    education: 'LL.B, National Law University Delhi (NLU-D)',
    experience: '18+ years',
    specialization: ['Civil Litigation', 'Constitutional Law', 'RERA Matters'],
    barCouncil: 'Bar Council of Uttar Pradesh',
    email: 'rajesh.sharma@vlaw.com',
    phone: '+91 00000 00000',
    image: 'https://images.unsplash.com/photo-1701917945635-011592e526bf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D',
    awards: ['Best Civil Lawyer UP 2022', 'Legal Excellence Award']
  },
  {
    name: 'Adv. Priya Patel Gupta',
    designation: 'Managing Partner',
    education: 'LL.B, Government Law College Mumbai (GLC)',
    experience: '15+ years',
    specialization: ['Family Law', 'Corporate Law', 'Mediation'],
    barCouncil: 'Bar Council of Uttar Pradesh',
    email: 'priya.gupta@vlaw.com',
    phone: '+91 00000 00000',
    image: 'https://images.unsplash.com/photo-1662104935883-e9dd0619eaba?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    awards: ['Women Achiever Award 2023', 'Top Family Lawyer']
  },
  {
    name: 'Adv. Vikram Singh Chauhan',
    designation: 'Senior Associate',
    education: 'LL.B, National Law University Jodhpur (NLU-J)',
    experience: '10+ years',
    specialization: ['Criminal Defense', 'Cyber Law', 'Bail Matters'],
    barCouncil: 'Bar Council of Uttar Pradesh',
    email: 'vikram.chauhan@vlaw.com',
    phone: '+91 00000 00000',
    image: 'https://images.unsplash.com/photo-1767164520704-fc2a44498a11?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    awards: ['Young Lawyer of the Year 2021']
  },
  {
    name: 'Adv. Ananya Mishra',
    designation: 'Associate Partner',
    education: 'LL.B, Hidayatullah National Law University (HNLU)',
    experience: '8+ years',
    specialization: ['Real Estate', 'Property Law', 'Contract Drafting'],
    barCouncil: 'Bar Council of Uttar Pradesh',
    email: 'ananya.mishra@vlaw.com',
    phone: '+91 00000 00000',
    image: 'https://images.unsplash.com/photo-1762341120362-54c074c13ca6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc5fHx8ZW58MHx8fHx8',
    awards: ['Rising Star Award 2022']
  }
];


export const Team: React.FC = () => {
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);

    const [copied, setCopied] = useState(false);
    const handleCopy = async (phone: string) => { 
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="team" className="section-padding bg-surface">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">
            Our Legal Team
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">
            Meet Our Attorneys
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Experienced legal professionals dedicated to serving the people of Jhansi and surrounding areas
          </p>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {attorneys.map((attorney, index) => (
            <div 
              key={index}
              className="card group cursor-pointer overflow-hidden"
              onClick={() => setSelectedAttorney(attorney)}
            >
              <div className="relative overflow-hidden rounded-t-lg -mx-6 -mt-6 mb-4">
                <img 
                  src={attorney.image} 
                  alt={attorney.name}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">View Profile</p>
                </div>
              </div>
              
              <h3 className="font-heading text-lg font-semibold text-primary mb-1">
                {attorney.name}
              </h3>
              <p className="text-accent text-sm font-medium mb-3">{attorney.designation}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-text-secondary">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{attorney.education.split('(')[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <Award className="w-4 h-4 flex-shrink-0" />
                  <span>{attorney.experience}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-text-secondary mb-2">Specializations</p>
                <div className="flex flex-wrap gap-1">
                  {attorney.specialization.slice(0, 2).map((spec, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </StaggerContainer>

        {/* Attorney Detail Modal */}
        {selectedAttorney && (
          <div 
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedAttorney(null)}
          >
            <div 
              className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img 
                    src={selectedAttorney.image} 
                    alt={selectedAttorney.name}
                    className="w-full md:w-48 h-64 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h2 className="font-heading text-2xl font-semibold text-primary mb-1">
                      {selectedAttorney.name}
                    </h2>
                    <p className="text-accent font-medium mb-4">{selectedAttorney.designation}</p>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-text-secondary">
                        <GraduationCap className="w-4 h-4" />
                        <span>{selectedAttorney.education}</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Award className="w-4 h-4" />
                        <span>{selectedAttorney.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Phone className="w-4 h-4" />
                        <span>{selectedAttorney.phone}</span>
                        
                         <button 
                            onClick={() => handleCopy(selectedAttorney.phone)}
                        >
                          {copied ? <p className='px-2 py-1 bg-primary/10 text-primary text-xs rounded' >Copied!</p> : <Copy className="w-4 h-5 inline-block" />} 
                         </button>

                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <span className="text-xs bg-primary/10 px-2 py-1 rounded">{selectedAttorney.barCouncil}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-xs text-text-secondary mb-2">Specializations</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedAttorney.specialization.map((spec, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-xs text-text-secondary mb-2">Awards & Recognition</p>
                      <div className="space-y-1">
                        {selectedAttorney.awards.map((award, idx) => (
                          <p key={idx} className="text-sm text-primary flex items-center gap-2">
                            <Award className="w-3 h-3" />
                            {award}
                          </p>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <a href={`mailto:${selectedAttorney.email}`} className="btn-secondary text-sm flex items-center justify-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </a>
                      <a href={`tel:${selectedAttorney.phone.replace(/\s/g, '')}`} className="btn-primary text-sm flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" />
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedAttorney(null)}
                  className="absolute top-4 right-4 text-text-secondary hover:text-primary"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
