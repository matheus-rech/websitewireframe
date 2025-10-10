import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Resources' },
    { id: 'brain-health', name: 'Brain Health' },
    { id: 'spine-care', name: 'Spine Care' },
    { id: 'stroke-prevention', name: 'Stroke Prevention' },
    { id: 'patient-guides', name: 'Patient Guides' },
    { id: 'recovery-tips', name: 'Recovery Tips' }
  ];

  const resources = [
    {
      id: 1,
      title: 'Understanding Stroke Warning Signs: Time is Brain',
      description: 'Learn the critical signs of stroke and why immediate medical attention can save lives and prevent disability.',
      category: 'stroke-prevention',
      type: 'Guide',
      readTime: '8 min read',
      downloadable: true,
      featured: true,
      content: 'Comprehensive guide covering FAST symptoms, risk factors, and emergency response protocols.'
    },
    {
      id: 2,
      title: 'Pre-Surgery Preparation: What to Expect',
      description: 'Complete guide to preparing for neurosurgical procedures, from pre-op tests to post-surgery recovery.',
      category: 'patient-guides',
      type: 'Checklist',
      readTime: '12 min read',
      downloadable: true,
      content: 'Step-by-step checklist for surgical preparation, medications, and family coordination.'
    },
    {
      id: 3,
      title: 'Spine Health: Exercises for Daily Wellness',
      description: 'Simple exercises and lifestyle modifications to maintain spine health and prevent back pain.',
      category: 'spine-care',
      type: 'Video Guide',
      readTime: '15 min watch',
      downloadable: false,
      content: 'Demonstration videos of spine-friendly exercises and ergonomic practices.'
    },
    {
      id: 4,
      title: 'Brain Tumor FAQs: Common Questions Answered',
      description: 'Addressing the most common concerns and questions about brain tumor diagnosis and treatment.',
      category: 'brain-health',
      type: 'FAQ',
      readTime: '10 min read',
      downloadable: true,
      featured: true,
      content: 'Expert answers to frequently asked questions about brain tumors, treatment options, and prognosis.'
    },
    {
      id: 5,
      title: 'Recovery After Minimally Invasive Spine Surgery',
      description: 'Timeline and tips for optimal recovery after endoscopic discectomy and other MIS procedures.',
      category: 'recovery-tips',
      type: 'Timeline',
      readTime: '6 min read',
      downloadable: true,
      content: 'Day-by-day recovery timeline with activity guidelines and red flags to watch for.'
    },
    {
      id: 6,
      title: 'Preventing Secondary Strokes: Lifestyle Guide',
      description: 'Evidence-based lifestyle modifications to reduce the risk of recurrent stroke.',
      category: 'stroke-prevention',
      type: 'Guide',
      readTime: '14 min read',
      downloadable: true,
      content: 'Comprehensive lifestyle guide covering diet, exercise, medication compliance, and risk monitoring.'
    },
    {
      id: 7,
      title: 'Understanding Aneurysm Treatment Options',
      description: 'Comparing surgical clipping vs. endovascular coiling for intracranial aneurysms.',
      category: 'brain-health',
      type: 'Comparison',
      readTime: '11 min read',
      downloadable: true,
      content: 'Detailed comparison of treatment approaches with benefits, risks, and selection criteria.'
    },
    {
      id: 8,
      title: 'Family Guide: Supporting a Loved One Through Neurosurgery',
      description: 'Essential information for family members and caregivers during the surgical journey.',
      category: 'patient-guides',
      type: 'Guide',
      readTime: '9 min read',
      downloadable: true,
      content: 'Practical guidance for family support, communication with medical team, and emotional care.'
    }
  ];

  const filteredResources = selectedCategory === 'all' 
    ? resources 
    : resources.filter(resource => resource.category === selectedCategory);

  const featuredResources = resources.filter(resource => resource.featured);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-4 text-white border-white">
              Educational Resources
            </Badge>
            <h1 className="text-4xl drop-shadow-lg lg:text-5xl font-bold mb-6">
              Knowledge for Better Health
            </h1>
            <p className="text-xl text-white drop-shadow-md mb-8">
              Evidence-based guides, patient education materials, and expert insights 
              to help you make informed decisions about your neurological health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Patient Guides
              </Button>
              <Link to="/contact">
                <Button size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-700 font-semibold">
                  Ask a Question
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold text-center mb-12">Featured Resources</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {featuredResources.map((resource) => (
                <Card key={resource.id} className="border-l-4 border-l-accent">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="info">{resource.type}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        {resource.readTime}
                      </div>
                    </div>
                    <CardTitle className="text-xl mb-3">{resource.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-600 mb-4">{resource.description}</p>
                    <p className="text-sm text-gray-700 mb-6">{resource.content}</p>
                    
                    <div className="flex gap-3">
                      <Button size="sm">
                        Read Article
                      </Button>
                      {resource.downloadable && (
                        <Button size="sm" variant="outline">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                          Download PDF
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Resources with Filters */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold text-center mb-8">All Resources</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Resource Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge 
                        variant={resource.featured ? "default" : "info"}
                        className={resource.featured ? "bg-accent" : ""}
                      >
                        {resource.type}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        {resource.readTime}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-600 mb-6">{resource.description}</p>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        Read More
                      </Button>
                      {resource.downloadable && (
                        <Button size="sm" variant="outline">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-green-700 to-green-900 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Stay Updated with Health Insights</h3>
                <p className="mb-6 text-white">
                  Get the latest articles, guides, and health tips delivered to your inbox monthly.
                </p>
                
                <div className="max-w-md mx-auto">
                  <div className="flex gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500"
                    />
                    <Button className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                      Subscribe
                    </Button>
                  </div>
                  <p className="text-xs text-blue-200 mt-2">
                    Unsubscribe anytime. We respect your privacy.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              {[
                {
                  question: "How accurate is the medical information provided?",
                  answer: "All content is reviewed by Dr. Rajesh Reddy Sannareddy and based on current evidence-based medicine. However, this information is for educational purposes and should not replace professional medical advice."
                },
                {
                  question: "Can I download the patient guides?",
                  answer: "Yes, most of our guides are available as downloadable PDFs. Look for the download icon next to resources that offer this option."
                },
                {
                  question: "How often is the content updated?",
                  answer: "We regularly review and update our content to reflect the latest medical research and treatment protocols. New resources are added monthly."
                },
                {
                  question: "Can I request specific topics?",
                  answer: "Absolutely! Contact us with topic suggestions and we'll consider them for future resources based on patient interest and medical relevance."
                }
              ].map((faq, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">{faq.question}</h4>
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/contact">
                <Button size="lg">
                  Have More Questions?
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}