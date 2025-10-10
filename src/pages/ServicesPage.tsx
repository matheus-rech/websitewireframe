import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { services } from '../data/healthcareData';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(services.map(service => service.category)))];
  
  const filteredServices = selectedCategory === 'All' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-br from-green-700 to-green-900 text-white py-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 text-white border-white">
              Comprehensive Neurosurgical Care
            </Badge>
            <h1 className="text-4xl drop-shadow-lg lg:text-5xl font-bold mb-6">
              Our Specialized Services
            </h1>
            <p className="text-xl text-white drop-shadow-md leading-relaxed">
              Advanced neurosurgical treatments with cutting-edge technology and personalized care. 
              From emergency stroke intervention to complex brain and spine surgeries.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Services Content */}
      <motion.section
        className="py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Browse by Specialty
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="mb-2"
                >
                  {category}
                </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
              <Card variant="elevated" className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="info" size="sm">
                      {service.category}
                    </Badge>
                    <div className="text-right">
                      <span className="text-sm text-gray-500 block">{service.duration}</span>
                      <span className="text-xs text-gray-400">{service.availability}</span>
                    </div>
                  </div>
                  <CardTitle as="h3" className="text-xl">
                    {service.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                  
                  {/* Key Benefits */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Key Benefits:</h4>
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

                  {/* Expanded Details */}
                  <AnimatePresence>
                  {expandedService === service.id && (
                    <motion.div
                      className="mt-6 pt-4 border-t border-gray-100"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Treatment Process */}
                      <div className="mb-6">
                        <h4 className="font-medium text-gray-900 mb-3">Treatment Process:</h4>
                        <div className="space-y-3">
                          {service.process.map((step) => (
                            <div key={step.step} className="flex items-start">
                              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold mr-3 mt-0.5 flex-shrink-0">
                                {step.step}
                              </div>
                              <div>
                                <p className="font-medium text-sm text-gray-900">{step.title}</p>
                                <p className="text-xs text-gray-600">{step.description}</p>
                                <span className="text-xs text-primary">{step.duration}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Who It's For */}
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Suitable For:</h4>
                        <ul className="space-y-1">
                          {service.whoItsFor.map((indication, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-600">
                              <svg className="w-3 h-3 mr-2 mt-1 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              {indication}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Contraindications */}
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Not Suitable For:</h4>
                        <ul className="space-y-1">
                          {service.contraindications.map((contraindication, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-600">
                              <svg className="w-3 h-3 mr-2 mt-1 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                              </svg>
                              {contraindication}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </CardContent>
                
                <CardFooter>
                  <div className="flex flex-col w-full space-y-2">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setExpandedService(
                          expandedService === service.id ? null : service.id
                        )}
                      >
                        {expandedService === service.id ? 'Show Less' : 'Learn More'}
                      </Button>
                      <Button size="sm" className="flex-1">
                        Book Consultation
                      </Button>
                    </div>
                    {service.price !== 'On Request' && (
                      <div className="text-center">
                        <span className="text-sm text-gray-500">Starting from </span>
                        <span className="font-semibold text-primary">{service.price}</span>
                      </div>
                    )}
                  </div>
                </CardFooter>
              </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Emergency CTA */}
      <motion.section
        className="bg-red-600 text-white py-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold mb-4 text-white drop-shadow-lg">
              Need Emergency Neurosurgical Care?
            </h2>
            <p className="text-xl text-white drop-shadow-md mb-6 drop-shadow-md">
              For stroke, head trauma, or other neurological emergencies,
              immediate intervention can be life-saving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-semibold shadow-xl">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Emergency: +91-9381794243
              </Button>
              <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-red-600 font-semibold shadow-xl">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Citizens Hospital Location
              </Button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Consultation CTA */}
      <motion.section
        className="py-16 bg-gray-100"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold text-gray-900 mb-4">
              Not Sure Which Treatment Is Right for You?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Schedule a consultation with Dr. Rajesh Reddy to discuss your condition 
              and explore the best treatment options for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                Book Consultation
              </Button>
              <Button size="lg" variant="outline">
                Second Opinion Request
              </Button>
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary mb-2">Same Day</div>
                <div className="text-gray-600">Consultation Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-2">Insurance</div>
                <div className="text-gray-600">Direct Billing Accepted</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-2">Telemedicine</div>
                <div className="text-gray-600">Remote Consultations</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}