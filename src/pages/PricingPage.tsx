import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export function PricingPage() {
  const pricingData = [
    {
      category: 'Stroke – Thrombectomy',
      consult: '₹1,200–1,800',
      diagnostics: 'CT/CTA per hospital',
      procedure: 'Estimate on request',
      notes: 'Cashless/insurance assistance available'
    },
    {
      category: 'Spine – MIS Discectomy',
      consult: '₹1,200–1,800',
      diagnostics: 'MRI review included',
      procedure: 'Estimate on request',
      notes: 'Package includes physio plan'
    },
    {
      category: 'Aneurysm Coiling/Flow Diversion',
      consult: '₹1,200–1,800',
      diagnostics: 'DSA as indicated',
      procedure: 'Estimate on request',
      notes: 'Device costs vary by case'
    },
    {
      category: 'Brain Tumor Resection',
      consult: '₹1,200–1,800',
      diagnostics: 'MRI/CT, labs',
      procedure: 'Estimate on request',
      notes: 'Multidisciplinary care plan'
    }
  ];

  const packages = [
    {
      name: '6-Week Spine Relief Pathway',
      description: 'Comprehensive spine care from diagnosis to recovery',
      includes: [
        '1 specialist consultation',
        'MRI review and analysis',
        'Tailored physiotherapy plan',
        'Pain management protocol',
        'Surgical candidacy assessment',
        '1 post-op tele-check (if operated)'
      ],
      outcomes: 'Pain reduction & function improvement',
      price: 'Package pricing on request',
      popular: true
    },
    {
      name: 'Stroke Prevention & Carotid Care',
      description: 'Complete cardiovascular risk assessment and management',
      includes: [
        'Risk profiling assessment',
        'Carotid/vertebral duplex study',
        'CTA review and interpretation',
        'Medical optimization plan',
        'Interventional planning (if indicated)',
        '3-month follow-up care'
      ],
      outcomes: 'Reduced stroke risk, clear intervention plan',
      price: 'Package pricing on request'
    },
    {
      name: 'Parkinson\'s DBS Journey',
      description: 'Complete deep brain stimulation pathway',
      includes: [
        'Neurology co-evaluation',
        'DBS candidacy workup',
        'Surgical planning & procedure',
        'Device programming roadmap',
        'Caregiver training sessions',
        'Long-term follow-up care'
      ],
      outcomes: 'Symptom relief & quality of life improvement',
      price: 'Comprehensive estimate on consultation'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-br from-green-700 to-green-900 text-white py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-4 text-white border-white">
              Transparent Pricing
            </Badge>
            <h1 className="text-4xl drop-shadow-lg lg:text-5xl font-bold mb-6">
              Clear, Honest Pricing for Quality Care
            </h1>
            <p className="text-xl text-white drop-shadow-md mb-8">
              No hidden fees, no surprises. Get detailed cost estimates before any procedure
              with insurance assistance and flexible payment options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking">
                <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 font-semibold">
                  Get Cost Estimate
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-700 font-semibold">
                  Insurance Questions?
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Pricing Policy */}
      <motion.section
        className="py-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-3xl drop-shadow-lg font-bold text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Our Pricing Philosophy
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <svg className="w-6 h-6 text-accent mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Transparent Estimates
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      All surgical procedures receive detailed written estimates before admission.
                      No surprises on your bill.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <svg className="w-6 h-6 text-accent mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                        <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                      </svg>
                      Insurance & EMI Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Cashless treatment where available, TPA coordination,
                      and flexible EMI options for all procedures.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <svg className="w-6 h-6 text-accent mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                      </svg>
                      Value-Based Care
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Package deals for comprehensive care pathways that deliver
                      better outcomes at transparent pricing.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <svg className="w-6 h-6 text-accent mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      No Hidden Costs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      What you see is what you pay. All additional costs
                      (devices, ICU, medications) disclosed upfront.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Individual Service Pricing */}
      <motion.section
        className="py-16 bg-gray-50"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl drop-shadow-lg font-bold text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Individual Service Pricing
            </motion.h2>

            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <table className="w-full bg-white rounded-lg shadow-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Service Category</th>
                    <th className="px-6 py-4 text-left">Consultation</th>
                    <th className="px-6 py-4 text-left">Diagnostics</th>
                    <th className="px-6 py-4 text-left">Procedure</th>
                    <th className="px-6 py-4 text-left">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData.map((item, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4 font-medium">{item.category}</td>
                      <td className="px-6 py-4 text-accent font-semibold">{item.consult}</td>
                      <td className="px-6 py-4">{item.diagnostics}</td>
                      <td className="px-6 py-4 font-medium">{item.procedure}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-gray-600 mb-4">
                <em>All surgical prices are individualized based on complexity.
                Patients receive written estimates prior to admission.</em>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/booking">
                  <Button>Get Detailed Estimate</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline">Insurance Questions</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Package Pricing */}
      <motion.section
        className="py-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl drop-shadow-lg font-bold text-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Care Package Pricing
            </motion.h2>
            <motion.p
              className="text-gray-600 text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Comprehensive care pathways designed for better outcomes and value
            </motion.p>

            <div className="grid lg:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Card className={`relative h-full transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl ${pkg.popular ? 'border-accent shadow-lg' : ''}`}>
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-accent text-white">Most Popular</Badge>
                      </div>
                    )}

                    <CardHeader>
                      <CardTitle className="text-xl mb-2">{pkg.name}</CardTitle>
                      <p className="text-gray-600">{pkg.description}</p>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Package Includes:</h4>
                          <ul className="text-sm space-y-1">
                            {pkg.includes.map((item, i) => (
                              <li key={i} className="flex items-start">
                                <svg className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm text-gray-700">Expected Outcomes:</h4>
                          <p className="text-sm text-gray-600">{pkg.outcomes}</p>
                        </div>

                        <div className="border-t pt-4">
                          <p className="font-semibold text-lg text-accent">{pkg.price}</p>
                          <p className="text-sm text-gray-600">EMI options available</p>
                        </div>

                        <div className="space-y-2">
                          <Link to="/booking">
                            <Button className="w-full" variant={pkg.popular ? 'primary' : 'outline'}>
                              Book Consultation
                            </Button>
                          </Link>
                          <Link to="/contact">
                            <Button variant="ghost" className="w-full text-sm">
                              Get Package Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Payment Options */}
      <motion.section
        className="py-16 bg-gray-50"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl drop-shadow-lg font-bold mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Flexible Payment Options
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="bg-white p-6 rounded-lg shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Insurance & Cashless</h3>
                  <p className="text-gray-600">Direct billing with major insurers. TPA coordination for hassle-free treatment.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="bg-white p-6 rounded-lg shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.279 4.784 11.232 4 10 4s-2.279.784-2.979 1.95c-.285.475-.507 1-.67 1.55H6a1 1 0 000 2h.013a9.358 9.358 0 000 1H6a1 1 0 100 2h.351c.163.55.385 1.075.67 1.55C7.721 15.216 8.768 16 10 16s2.279-.784 2.979-1.95a1 1 0 10-1.715-1.029C10.792 13.807 10.304 14 10 14c-.304 0-.792-.193-1.264-.979a4.265 4.265 0 01-.264-.521H10a1 1 0 100-2H8.017a7.36 7.36 0 010-1H10a1 1 0 100-2H8.472c.08-.185.167-.36.264-.521z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">EMI & Financing</h3>
                  <p className="text-gray-600">0% EMI options available. Easy financing for major procedures and packages.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="bg-white p-6 rounded-lg shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Multiple Payment Methods</h3>
                  <p className="text-gray-600">Cash, cards, UPI, digital wallets, and bank transfers. Whatever works for you.</p>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link to="/contact">
                <Button size="lg">
                  Need Help with Payment Options?
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
