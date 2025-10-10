import React from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { practitioner, testimonials, stats } from '../data/healthcareData';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-4 text-white border-white">
                Leading Neurosurgeon
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                {practitioner.name}
              </h1>
              <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                {practitioner.title}
              </p>
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 mr-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-blue-100">{practitioner.rating}/5 ({practitioner.reviewCount} reviews)</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                  Book Consultation
                </Button>
                <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-700 font-semibold">
                  Download CV
                </Button>
              </div>
            </div>

            {/* Doctor Image Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-white bg-opacity-10 rounded-lg p-8 backdrop-blur-sm">
                <div className="h-full bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <svg className="w-32 h-32 mx-auto mb-4 opacity-60" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <p className="text-lg font-medium">Dr. Rajesh Reddy Sannareddy</p>
                  </div>
                </div>
              </div>
              
              {/* Achievement Badges */}
              <div className="absolute top-4 right-4 space-y-2">
                <Badge variant="success" className="block">
                  Gold Medalist
                </Badge>
                <Badge variant="info" className="block">
                  {stats.procedures} Surgeries
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Bio */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              About Dr. Rajesh Reddy
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">{practitioner.bio}</p>
              <p className="mb-6">
                With over {stats.yearsOfExperience} years of experience in neurosurgery, Dr. Rajesh Reddy has established himself as one of Hyderabad's most trusted neurosurgeons. His commitment to excellence is reflected in his academic achievements, having secured gold medals in both MBBS and MS degrees, and topping the MCh Neurosurgery examination.
              </p>
              <p className="mb-8">
                Dr. Rajesh's philosophy centers on "{practitioner.philosophy}" He believes that every patient deserves access to world-class neurological care delivered with empathy and cutting-edge medical technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Education & Qualifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {practitioner.qualifications.map((qualification, index) => (
                <Card key={index} variant="elevated" className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {qualification}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {qualification.includes('Gold Medalist') ? 'Awarded for academic excellence' : 
                           qualification.includes('MRCS') ? 'Royal College of Surgeons of Edinburgh' :
                           qualification.includes('MCh') ? 'Examination Topper - Advanced Neurosurgical Training' :
                           qualification.includes('DNB') ? 'Diplomate of National Board' :
                           qualification.includes('FINR') ? 'Fellowship in Interventional Neuroradiology' :
                           'Professional medical qualification'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Areas of Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {practitioner.specializations.map((specialization, index) => (
                <Card key={index} variant="bordered" className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 mb-1">
                          {specialization}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {specialization.includes('Microvascular') ? 'Advanced microsurgical techniques for complex vascular procedures' :
                           specialization.includes('Neuro-oncology') ? 'Comprehensive brain tumor treatment and skull base surgery' :
                           specialization.includes('Minimally invasive') ? 'Endoscopic and microscopic spine surgery techniques' :
                           specialization.includes('Functional') ? 'Deep brain stimulation and chronic pain management' :
                           specialization.includes('Neurotrauma') ? '24/7 emergency neurosurgical care and trauma management' :
                           'Mechanical thrombectomy and endovascular stroke intervention'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Experience & Achievements
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">{stats.procedures}</div>
                <div className="text-blue-100">Successful Surgeries</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">{stats.yearsOfExperience}</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">{stats.successRate}</div>
                <div className="text-blue-100">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">{stats.patientsServed}</div>
                <div className="text-blue-100">Patients Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              What Patients Say
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Real experiences from patients who have received care from Dr. Rajesh Reddy
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} variant="elevated" className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400 mr-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      {testimonial.verified && (
                        <Badge variant="success" size="sm">
                          Verified Patient
                        </Badge>
                      )}
                    </div>
                    
                    <blockquote className="text-gray-600 mb-4 leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div className="border-t pt-4 flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.service}</p>
                      </div>
                      <span className="text-xs text-gray-400">{testimonial.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Languages & Availability */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card variant="bordered">
                <CardHeader>
                  <CardTitle>Languages Spoken</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {practitioner.languages.map((language, index) => (
                      <Badge key={index} variant="outline">
                        {language}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card variant="bordered">
                <CardHeader>
                  <CardTitle>Availability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-2">{practitioner.availability}</p>
                  <Badge variant="success" size="sm">
                    Currently Accepting Patients
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">
              Schedule Your Consultation Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Take the first step towards better neurological health. 
              Dr. Rajesh Reddy is ready to provide you with expert care and personalized treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                Book Appointment
              </Button>
              <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-700 font-semibold">
                Call +91-9381794243
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}