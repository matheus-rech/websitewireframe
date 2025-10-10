import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { programs } from '../data/healthcareData';

export function ProgramsPage() {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 text-white border-white">
              Comprehensive Care Programs
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 drop-shadow-lg">
              Treatment Programs & Pathways
            </h1>
            <p className="text-xl text-white leading-relaxed drop-shadow-md">
              Structured treatment programs designed for optimal outcomes and comprehensive care 
              throughout your neurological health journey.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {programs.map((program) => (
              <Card key={program.id} variant="elevated" className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="info" size="sm">
                      {program.category}
                    </Badge>
                    <div className="text-right">
                      <span className="text-sm text-gray-500 block">{program.duration}</span>
                      <span className="text-xs text-gray-400">{program.sessions} sessions</span>
                    </div>
                  </div>
                  <CardTitle as="h2" className="text-2xl">
                    {program.name}
                  </CardTitle>
                  <p className="text-gray-600 mt-2">{program.shortDescription}</p>
                </CardHeader>
                
                <CardContent>
                  {/* Success Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{program.successRate}%</div>
                      <div className="text-xs text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">{program.completionRate}%</div>
                      <div className="text-xs text-gray-600">Completion Rate</div>
                    </div>
                  </div>

                  {/* Program Includes */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Program Includes:</h4>
                    <ul className="space-y-2">
                      {program.includes.map((item, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <svg className="w-3 h-3 mr-2 mt-1 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expected Outcomes */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Expected Outcomes:</h4>
                    <ul className="space-y-2">
                      {program.expectedOutcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <svg className="w-3 h-3 mr-2 mt-1 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Target Conditions */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Suitable For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.targetConditions.map((condition, index) => (
                        <Badge key={index} variant="outline" size="sm">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Detailed Timeline */}
                  {selectedProgram === program.id && (
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-4">Program Timeline:</h4>
                      <div className="space-y-4">
                        {program.timeline.map((phase) => (
                          <div key={phase.week} className="flex items-start">
                            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold mr-4 mt-0.5 flex-shrink-0">
                              {phase.week}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium text-gray-900 mb-1">{phase.title}</h5>
                              <ul className="space-y-1">
                                {phase.activities.map((activity, index) => (
                                  <li key={index} className="text-sm text-gray-600 flex items-start">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                                    {activity}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
                
                <CardFooter>
                  <div className="flex flex-col w-full space-y-2">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setSelectedProgram(
                          selectedProgram === program.id ? null : program.id
                        )}
                      >
                        {selectedProgram === program.id ? 'Hide Timeline' : 'View Timeline'}
                      </Button>
                      <Button size="sm" className="flex-1">
                        Enroll Now
                      </Button>
                    </div>
                    <div className="text-center">
                      <span className="text-sm text-gray-500">Program fee: </span>
                      <span className="font-semibold text-primary">{program.price}</span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">
              Why Choose Our Structured Programs?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
                <p className="text-white">
                  Evidence-based programs with consistently high success rates and patient satisfaction.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Comprehensive Care</h3>
                <p className="text-white">
                  Complete treatment pathway from diagnosis to recovery with ongoing support.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Personalized Approach</h3>
                <p className="text-white">
                  Tailored treatment plans adapted to your specific condition and needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment CTA */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Start Your Treatment Program?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Speak with Dr. Rajesh Reddy to determine which program is best suited for your condition 
              and start your journey to better neurological health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline">
                Download Program Brochures
              </Button>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">85-95%</div>
                <div className="text-gray-600">Program Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">6-12 weeks</div>
                <div className="text-gray-600">Typical Program Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">Flexible</div>
                <div className="text-gray-600">Payment Options Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}