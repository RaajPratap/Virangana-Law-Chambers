import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { AnimatedSection } from '../animations/AnimatedSection';
import { RevealLine } from '../animations/RevealLine';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addQuery, selectHasQueries } from '../../store/queriesSlice';
import config from '../../utils/config';

interface FormData {
  name: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
}

const practiceAreas = [
  'Family Law',
  'Criminal Defense',
  'Corporate Law',
  'Real Estate',
  'Personal Injury',
  'Employment Law',
  'Civil Litigation',
  'Estate Planning',
  'Other'
];

export const Contact: React.FC = () => {
  const dispatch = useAppDispatch();
  const hasQueries = useAppSelector(selectHasQueries);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    practiceArea: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.practiceArea) {
      newErrors.practiceArea = 'Please select a practice area';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your legal matter';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      // DEBUG: Log the form data being sent
      console.log('DEBUG Contact: Submitting form data:', formData);
      
      // Actually send data to the backend API
      const response = await fetch(`${config.apiUrl}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          practiceArea: formData.practiceArea,
          message: formData.message,
        }),
      });
      
      console.log('DEBUG Contact: API response status:', response.status);
      
      const data = await response.json();
      console.log('DEBUG Contact: API response data:', data);
      
      if (response.ok && data.success) {
        // Save to Redux store with the MongoDB _id from the API response
        // This ensures the ID in Redux matches the database _id
        dispatch(addQuery({
          id: data.data?._id || data.data?.id || Date.now().toString(), // Use MongoDB _id if available
          email: formData.email,
          name: formData.name,
          practiceArea: formData.practiceArea,
          submittedAt: new Date().toISOString()
        }));
        
        console.log('DEBUG Contact: Query saved to Redux with ID:', data.data?._id || data.data?.id);
        
        setIsSubmitted(true);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            practiceArea: '',
            message: ''
          });
          setIsSubmitted(false);
        }, 3000);
      } else {
        console.error('DEBUG Contact: API error:', data.message);
        setErrors({ message: data.message || 'Failed to submit query. Please try again.' });
      }
    } catch (err) {
      console.error('DEBUG Contact: Submit error:', err);
      setErrors({ message: 'Network error. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-4">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary mb-4">
            Contact Us
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Schedule a consultation or visit our Jhansi office to discuss your legal matter
          </p>
          <RevealLine className="max-w-xs mx-auto mt-6" />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <AnimatedSection>
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Office Information
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Address</p>
                      <p className="text-text-secondary text-sm">{config.contact.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Phone</p>
                      <a href={`tel:${config.contact.phone.replace(/\s/g, '')}`} className="text-text-secondary text-sm hover:text-accent">
                        {config.contact.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Email</p>
                      <a href={`mailto:${config.contact.email}`} className="text-text-secondary text-sm hover:text-accent">
                        {config.contact.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Working Hours</p>
                      <p className="text-text-secondary text-sm">{config.contact.workingHours}</p>
                      <p className="text-xs text-text-secondary mt-1">Sunday appointments available on request</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-surface rounded-lg p-4">
                <p className="text-sm text-text-secondary mb-2">Find us in Jhansi</p>
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-primary font-medium">Jhansi Law Associates</p>
                    <p className="text-sm text-text-secondary">Civil Lines, Jhansi</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection delay={0.2}>
            <div className="card">
              <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                Schedule a Consultation
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="font-heading text-lg font-semibold text-primary mb-2">
                    Thank You!
                  </h4>
                  <p className="text-text-secondary">
                    Your query has been submitted successfully. We will contact you within 24 hours.
                  </p>
                  {hasQueries && (
                    <p className="text-sm text-accent mt-4">
                      You can view your query status in "My Queries"
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-lg border ${errors.name ? 'border-red-500' : 'border-border'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 rounded-lg border ${errors.email ? 'border-red-500' : 'border-border'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-primary mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-border'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all`}
                        placeholder="+91 98765 43210"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-1">
                      Practice Area *
                    </label>
                    <select
                      name="practiceArea"
                      value={formData.practiceArea}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-lg border ${errors.practiceArea ? 'border-red-500' : 'border-border'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all bg-white`}
                    >
                      <option value="">Select a practice area</option>
                      {practiceAreas.map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                    {errors.practiceArea && <p className="text-red-500 text-xs mt-1">{errors.practiceArea}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-1">
                      Tell us about your legal matter *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full px-4 py-2 rounded-lg border ${errors.message ? 'border-red-500' : 'border-border'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all resize-none`}
                      placeholder="Please describe your case briefly..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Query
                      </>
                    )}
                  </button>

                  <p className="text-xs text-text-secondary text-center">
                    By submitting this form, you agree to our privacy policy. We will never share your information with third parties.
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
