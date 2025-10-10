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
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Large Backdrop Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(59 130 246 / 0.08) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-blue-100/40 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-green-100/40 to-transparent rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full mb-6 hover:bg-green-100 transition-colors duration-300">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-green-900">Specialized Neurological Care</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
                Expert Brain & Spine
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-green-600 to-blue-700 bg-clip-text text-transparent">Surgery in Hyderabad</span>
              </h1>

              <p className="text-xl mb-8 text-gray-700 leading-relaxed">
                Dr. Rajesh Reddy Sannareddy offers advanced neurosurgical treatments with
                <span className="font-semibold text-gray-900"> 5000+ successful procedures</span>. From minimally invasive spine surgery to
                emergency stroke care - comprehensive neurological solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link to="/booking">
                  <Button size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-8">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Book Consultation
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-8">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Emergency: 24/7
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="group">
                  <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stats.procedures}</div>
                    <div className="text-xs text-gray-600 font-medium">Surgeries</div>
                  </div>
                </div>
                <div className="group">
                  <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-green-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="text-3xl font-bold text-green-600 mb-1">{stats.successRate}</div>
                    <div className="text-xs text-gray-600 font-medium">Success Rate</div>
                  </div>
                </div>
                <div className="group">
                  <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-yellow-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.rating}/5</div>
                    <div className="text-xs text-gray-600 font-medium">Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative group">
                {/* Image Container */}
                <div className="relative bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl p-1 hover:from-blue-200 hover:to-green-200 transition-all duration-500">
                  <div className="bg-white rounded-3xl p-6 shadow-xl">
                    <Image
                      src={imageAssets.hero.brainCare}
                      alt="Professional Brain Care - Dr. Rajesh Reddy Neurosurgery"
                      className="aspect-video rounded-2xl object-cover w-full"
                    />
                  </div>
                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 right-6 bg-white rounded-2xl p-5 shadow-2xl border border-gray-100 hover:-translate-y-2 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-bold text-gray-900 mb-0.5">Available Today</p>
                      <p className="text-sm text-gray-600">Same-day consultations</p>
                    </div>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute -top-4 -right-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white px-5 py-3 rounded-xl shadow-xl hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-xs font-medium">Experience</div>
                    <div className="text-xl font-bold">{stats.yearsOfExperience}+ Years</div>
                  </div>
                </div>
              </div>
            </div>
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
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Doctor Image */}
            <div className="relative lg:order-1 order-2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl opacity-25 group-hover:opacity-40 transition-opacity"></div>
                <Image
                  src={imageAssets.doctor.portrait}
                  alt="Dr. Rajesh Reddy Sannareddy - Leading Neurosurgeon"
                  className="relative aspect-[3/4] rounded-3xl object-cover w-full shadow-2xl"
                />
              </div>

              {/* Achievement Badges */}
              <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600">{stats.procedures}</div>
                    <div className="text-xs text-gray-600 font-medium">Surgeries</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">{stats.yearsOfExperience}+</div>
                    <div className="text-xs text-gray-600 font-medium">Years Exp</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:order-2 order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-200 rounded-full mb-6">
                <span className="text-sm font-semibold text-green-800">Leading Neurosurgeon</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Meet Dr. Rajesh Reddy Sannareddy
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Senior Consultant – Brain, Spine & Endovascular Neurosurgery
              </p>

              <div className="flex items-center gap-2 mb-8">
                <div className="flex">
                  {[1,2,3,4,5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-700">4.9/5 (127 reviews)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Education & Training</h4>
                  <ul className="space-y-2">
                    {practitioner.qualifications.slice(0, 3).map((qual, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <svg className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Specializations</h4>
                  <ul className="space-y-2">
                    {practitioner.specializations.slice(0, 3).map((spec, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <svg className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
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
                  <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-8">
                    Book Consultation
                  </Button>
                </Link>
                <Button variant="outline" className="w-full sm:w-auto border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-8">
                  View Full Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Showcase Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-50 text-blue-700 border-blue-200">World-Class Facilities</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              State-of-the-Art Healthcare Environment
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience advanced neurological care in modern, well-equipped facilities designed for your comfort and recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={imageAssets.facility.exterior}
                  alt="Citizens Hospital Exterior - Modern Healthcare Facility"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Healthcare Facility</h3>
                <p className="text-gray-600">
                  Citizens Hospital, Nallagandla - A premier healthcare destination equipped with cutting-edge medical technology.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={imageAssets.facility.operatingRoom}
                  alt="Advanced Operating Room with Latest Equipment"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Operating Rooms</h3>
                <p className="text-gray-600">
                  Fully equipped surgical suites with the latest neurosurgical instruments and imaging technology.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={imageAssets.facility.reception}
                  alt="Comfortable Reception and Waiting Area"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Comfortable Environment</h3>
                <p className="text-gray-600">
                  Welcoming reception area designed for patient comfort with efficient service and care coordination.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Link to="/contact">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Visit Citizens Hospital Location
              </Button>
            </Link>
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
            <a href={`tel:${contactInfo.phone}`}>
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call {contactInfo.phone}
              </Button>
            </a>
            <Link to="/booking">
              <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-700 font-semibold">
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
            <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white text-center border-0 shadow-2xl">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-4 text-white">Not Sure Where to Start?</h3>
                <p className="text-xl mb-8 text-white font-medium">
                  Get personalized guidance with a free 10-minute discovery call.
                  Understand your condition and explore the best treatment options.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/booking">
                    <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Free Discovery Call
                    </Button>
                  </Link>
                  <a href="https://api.whatsapp.com/send?phone=919381794243&text=Hi" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-700 font-semibold">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
                      </svg>
                      WhatsApp Chat
                    </Button>
                  </a>
                </div>

                <p className="text-sm text-white mt-4 font-medium">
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