import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { Image } from '../components/ui/Image';
import { StructuredData } from '../components/seo/StructuredData';
import { services, programs, practitioner, testimonials, stats, contactInfo } from '../data/healthcareData';
import { imageAssets } from '../utils/images';

export function HomePage() {
  return (
    <div>
      <StructuredData type="organization" data={{}} />
      <StructuredData type="person" data={{}} />
      {/* Emergency Notice Bar */}
      <div className="bg-red-600 text-white py-2 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center text-sm font-medium">
            <svg className="w-4 h-4 mr-2 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>STROKE EMERGENCY? Time is Brain! Call </span>
            <a href="tel:+919381794243" className="underline font-bold mx-1">+91 9381794243</a>
            <span> immediately for 24/7 coordination</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Large Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary-dark/90 to-blue-900/95 z-10"></div>
          <Image
            src={imageAssets.hero.brainCare}
            alt="Medical Background"
            className="w-full h-full object-cover opacity-40"
          />

          {/* Animated Background Elements */}
          <div className="absolute inset-0 z-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-30 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-white">
              <div className="animate-slide-up">
                <Badge variant="outline" className="mb-6 text-white border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/50 transition-all duration-300">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Specialized Neurological Care
                  </span>
                </Badge>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
                Expert Brain & Spine
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-300 to-orange-400 animate-shimmer">Surgery in Hyderabad</span>
              </h1>

              <p className="text-xl lg:text-2xl mb-10 text-blue-50 leading-relaxed max-w-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Dr. Rajesh Reddy Sannareddy offers advanced neurosurgical treatments with
                <span className="font-semibold text-white"> 5000+ successful procedures</span>. From minimally invasive spine surgery to
                emergency stroke care - comprehensive neurological solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/booking">
                  <Button size="xl" variant="secondary" className="group shadow-2xl hover:shadow-accent/50">
                    <svg className="w-6 h-6 mr-2 transform group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Book Consultation
                  </Button>
                </Link>
                <Button size="xl" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary shadow-xl hover:shadow-2xl">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Emergency: 24/7
                </Button>
              </div>

              {/* Quick Stats - Enhanced */}
              <div className="grid grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <div className="group cursor-pointer">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-2xl">
                    <div className="text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">{stats.procedures}</div>
                    <div className="text-sm text-blue-100 font-medium">Successful Surgeries</div>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-2xl">
                    <div className="text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">{stats.successRate}</div>
                    <div className="text-sm text-blue-100 font-medium">Success Rate</div>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-2xl">
                    <div className="text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">{stats.rating}/5</div>
                    <div className="text-sm text-blue-100 font-medium">Patient Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image Card */}
            <div className="lg:col-span-5 relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative group perspective-1000">
                {/* Glowing Border Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent via-yellow-400 to-orange-500 rounded-3xl opacity-75 group-hover:opacity-100 blur-xl group-hover:blur-2xl transition-all duration-500 animate-glow"></div>

                {/* Main Image Container */}
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 transform group-hover:scale-105 transition-all duration-500 shadow-2xl">
                  <Image
                    src={imageAssets.doctor.portrait}
                    alt="Dr. Rajesh Reddy Sannareddy - Leading Neurosurgeon"
                    className="aspect-[4/5] rounded-2xl object-cover w-full shadow-2xl"
                  />

                  {/* Floating Info Card */}
                  <div className="absolute -bottom-8 -left-8 right-8 bg-white rounded-2xl p-6 shadow-2xl transform group-hover:-translate-y-2 transition-all duration-300 animate-float">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-bold text-gray-900 mb-1">Available Today</p>
                        <p className="text-sm text-gray-600">Same-day consultations • 24/7 Emergency</p>
                      </div>
                    </div>
                  </div>

                  {/* Achievement Badges */}
                  <div className="absolute -top-4 -right-4 space-y-3">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white px-4 py-2 rounded-xl shadow-lg transform hover:scale-110 transition-transform cursor-pointer animate-float">
                      <div className="text-xs font-medium">Experience</div>
                      <div className="text-xl font-bold">{stats.yearsOfExperience}+ Years</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer">
            <span className="text-sm font-medium">Scroll to explore</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Specialized Neurosurgical Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive brain, spine, and vascular neurosurgery with cutting-edge 
              techniques and personalized care for optimal outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <Card key={service.id} variant="elevated" className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="info" size="sm">
                      {service.category}
                    </Badge>
                    <span className="text-sm text-gray-500">{service.duration}</span>
                  </div>
                  <CardTitle as="h3" className="text-lg">
                    {service.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Key Benefits:</h4>
                    <ul className="space-y-1">
                      {service.benefits.slice(0, 3).map((benefit, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <svg className="w-3 h-3 mr-2 mt-1 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* About Doctor Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="success" className="mb-4">
                Leading Neurosurgeon
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Meet Dr. Rajesh Reddy Sannareddy
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {practitioner.bio}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Education & Training</h4>
                  <ul className="space-y-1">
                    {practitioner.qualifications.slice(0, 4).map((qual, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <svg className="w-3 h-3 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Specializations</h4>
                  <ul className="space-y-1">
                    {practitioner.specializations.slice(0, 4).map((spec, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <svg className="w-3 h-3 mr-2 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking">
                  <Button>
                    Book Consultation
                  </Button>
                </Link>
                <Button variant="outline">
                  View Full Profile
                </Button>
              </div>
            </div>

            {/* Doctor Image */}
            <div className="relative">
              <Image
                src={imageAssets.doctor.portrait}
                alt="Dr. Rajesh Reddy Sannareddy - Leading Neurosurgeon"
                className="aspect-square rounded-lg object-cover w-full shadow-lg"
              />
              
              {/* Achievement Badges */}
              <div className="absolute top-4 right-4 space-y-2">
                <Badge variant="success" className="block">
                  {stats.procedures} Surgeries
                </Badge>
                <Badge variant="info" className="block">
                  {stats.yearsOfExperience} Years Experience
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from patients who have experienced exceptional care and successful outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} variant="elevated" className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    {testimonial.verified && (
                      <Badge variant="success" size="sm" className="ml-2">
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t pt-4">
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.service}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline">
              Read More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Start Your Healing Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Don't let neurological conditions limit your life. Schedule a consultation 
            with Dr. Rajesh Reddy and take the first step toward recovery.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call {contactInfo.phone}
            </Button>
            <Link to="/booking">
              <Button size="lg" variant="outline">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                Book Online
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-accent mb-2">Same Day</div>
              <div className="text-blue-100">Consultation Available</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent mb-2">24/7</div>
              <div className="text-blue-100">Emergency Care</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent mb-2">Insurance</div>
              <div className="text-blue-100">Accepted & Direct Billing</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">What is the treatment window for stroke thrombectomy?</h4>
                  <p className="text-gray-600">Up to 6 hours from symptom onset, with selected cases treatable up to 24 hours based on advanced imaging criteria.</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">When do I need surgery for a slipped disc?</h4>
                  <p className="text-gray-600">Surgery is considered after failed conservative care (6-12 weeks) or when there are neurological deficits like weakness or severe sciatica.</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">How long is recovery after minimally invasive spine surgery?</h4>
                  <p className="text-gray-600">Most patients walk the same day, return to desk work in 1-2 weeks, and full activities in 6-8 weeks with proper rehabilitation.</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Do you accept insurance and offer cashless treatment?</h4>
                  <p className="text-gray-600">Yes, we work with major insurers for cashless treatment and provide TPA coordination. EMI options also available for procedures.</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Link to="/resources">
                <Button variant="outline">View All FAQs & Guides</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Call CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-accent to-accent-dark text-white text-center">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-4">Not Sure Where to Start?</h3>
                <p className="text-xl mb-8 text-orange-100">
                  Get personalized guidance with a free 10-minute discovery call. 
                  Understand your condition and explore the best treatment options.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/booking">
                    <Button size="lg" variant="secondary">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Free Discovery Call
                    </Button>
                  </Link>
                  <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-accent">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                      </svg>
                      WhatsApp Chat
                    </Button>
                  </a>
                </div>

                <p className="text-sm text-orange-200 mt-4">
                  Available Mon-Sat 9AM-8PM • Emergency consultations available 24/7
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}