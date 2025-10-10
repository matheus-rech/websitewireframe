import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { services, programs, contactInfo } from '../data/healthcareData';

export function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    appointmentType: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    urgency: 'routine',
    patientInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      insurance: ''
    },
    medicalInfo: {
      condition: '',
      symptoms: '',
      previousTreatment: '',
      medications: '',
      allergies: ''
    }
  });

  const handleInputChange = (section: string, field: string, value: string) => {
    if (section === 'root') {
      setBookingData({ ...bookingData, [field]: value });
    } else {
      setBookingData({
        ...bookingData,
        [section]: {
          ...(bookingData as any)[section],
          [field]: value
        }
      });
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 text-white border-white">
              Book Your Appointment
            </Badge>
            <h1 className="text-4xl drop-shadow-lg lg:text-5xl font-bold mb-6">
              Schedule Your Consultation
            </h1>
            <p className="text-xl text-white drop-shadow-md leading-relaxed">
              Take the first step toward better neurological health. 
              Dr. Rajesh Reddy is ready to provide expert care tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= stepNumber 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step > stepNumber ? 'bg-primary' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>Service Selection</span>
              <span>Patient Info</span>
              <span>Medical Info</span>
              <span>Confirmation</span>
            </div>
          </div>

          <Card variant="elevated">
            <CardContent className="p-8">
              
              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div>
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>Select Appointment Type</CardTitle>
                  </CardHeader>
                  
                  <div className="space-y-6">
                    {/* Appointment Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        What type of appointment do you need?
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { value: 'consultation', label: 'Initial Consultation', desc: 'First-time visit for diagnosis and treatment planning' },
                          { value: 'follow-up', label: 'Follow-up Visit', desc: 'Post-treatment check-up or ongoing care' },
                          { value: 'second-opinion', label: 'Second Opinion', desc: 'Review existing diagnosis or treatment plan' },
                          { value: 'emergency', label: 'Emergency Consultation', desc: 'Urgent neurological concerns' }
                        ].map((type) => (
                          <div
                            key={type.value}
                            className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                              bookingData.appointmentType === type.value
                                ? 'border-primary bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => handleInputChange('root', 'appointmentType', type.value)}
                          >
                            <h3 className="font-semibold text-gray-900">{type.label}</h3>
                            <p className="text-sm text-gray-600 mt-1">{type.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Select Service (Optional)
                      </label>
                      <select
                        value={bookingData.service}
                        onChange={(e) => handleInputChange('root', 'service', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        <option value="">General Consultation</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Urgency */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Urgency Level
                      </label>
                      <div className="flex space-x-4">
                        {[
                          { value: 'routine', label: 'Routine', color: 'text-green-600' },
                          { value: 'urgent', label: 'Urgent (Within week)', color: 'text-yellow-600' },
                          { value: 'emergency', label: 'Emergency (Same day)', color: 'text-red-600' }
                        ].map((urgency) => (
                          <label key={urgency.value} className="flex items-center">
                            <input
                              type="radio"
                              name="urgency"
                              value={urgency.value}
                              checked={bookingData.urgency === urgency.value}
                              onChange={(e) => handleInputChange('root', 'urgency', e.target.value)}
                              className="mr-2"
                            />
                            <span className={`text-sm font-medium ${urgency.color}`}>
                              {urgency.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {bookingData.urgency === 'emergency' && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-start">
                          <svg className="w-5 h-5 text-red-600 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-red-800">
                              For medical emergencies, please call directly:
                            </p>
                            <p className="text-sm text-red-700">
                              <a href={`tel:${contactInfo.phone}`} className="underline font-semibold">
                                {contactInfo.phone}
                              </a>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Patient Information */}
              {step === 2 && (
                <div>
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>Patient Information</CardTitle>
                  </CardHeader>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingData.patientInfo.firstName}
                        onChange={(e) => handleInputChange('patientInfo', 'firstName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Enter first name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingData.patientInfo.lastName}
                        onChange={(e) => handleInputChange('patientInfo', 'lastName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Enter last name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={bookingData.patientInfo.email}
                        onChange={(e) => handleInputChange('patientInfo', 'email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={bookingData.patientInfo.phone}
                        onChange={(e) => handleInputChange('patientInfo', 'phone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingData.patientInfo.dateOfBirth}
                        onChange={(e) => handleInputChange('patientInfo', 'dateOfBirth', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender
                      </label>
                      <select
                        value={bookingData.patientInfo.gender}
                        onChange={(e) => handleInputChange('patientInfo', 'gender', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address
                      </label>
                      <textarea
                        rows={3}
                        value={bookingData.patientInfo.address}
                        onChange={(e) => handleInputChange('patientInfo', 'address', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                        placeholder="Enter your full address"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Insurance Information
                      </label>
                      <input
                        type="text"
                        value={bookingData.patientInfo.insurance}
                        onChange={(e) => handleInputChange('patientInfo', 'insurance', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Insurance provider and policy number"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Medical Information */}
              {step === 3 && (
                <div>
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>Medical Information</CardTitle>
                  </CardHeader>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Primary Condition/Concern *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={bookingData.medicalInfo.condition}
                        onChange={(e) => handleInputChange('medicalInfo', 'condition', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                        placeholder="Describe your main neurological condition or concern..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Symptoms
                      </label>
                      <textarea
                        rows={3}
                        value={bookingData.medicalInfo.symptoms}
                        onChange={(e) => handleInputChange('medicalInfo', 'symptoms', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                        placeholder="List your current symptoms, when they started, severity, etc..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Previous Treatment/Surgery
                      </label>
                      <textarea
                        rows={3}
                        value={bookingData.medicalInfo.previousTreatment}
                        onChange={(e) => handleInputChange('medicalInfo', 'previousTreatment', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                        placeholder="Any previous treatments, surgeries, or consultations for this condition..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Medications
                      </label>
                      <textarea
                        rows={2}
                        value={bookingData.medicalInfo.medications}
                        onChange={(e) => handleInputChange('medicalInfo', 'medications', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                        placeholder="List all current medications with dosages..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Allergies
                      </label>
                      <input
                        type="text"
                        value={bookingData.medicalInfo.allergies}
                        onChange={(e) => handleInputChange('medicalInfo', 'allergies', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Any known drug allergies or medical allergies"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {step === 4 && (
                <div>
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>Confirm Your Appointment</CardTitle>
                  </CardHeader>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      Appointment Request Submitted!
                    </h3>
                    
                    <p className="text-gray-600 mb-6">
                      Thank you for choosing PANCHATATVA HEALTHCARE. We've received your appointment request 
                      and will contact you within 2 hours to confirm your appointment time.
                    </p>

                    <div className="bg-white rounded-lg p-4 mb-6 text-left">
                      <h4 className="font-semibold text-gray-900 mb-2">What happens next:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          Our team will review your information and medical history
                        </li>
                        <li className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          We'll call you to confirm appointment date and time
                        </li>
                        <li className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          You'll receive appointment confirmation via email/SMS
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button>
                        Return to Home
                      </Button>
                      <Button variant="outline">
                        Print Confirmation
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              {step < 4 && (
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={step === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={step === 3 ? () => setStep(4) : nextStep}
                    disabled={
                      (step === 1 && !bookingData.appointmentType) ||
                      (step === 2 && (!bookingData.patientInfo.firstName || !bookingData.patientInfo.lastName || !bookingData.patientInfo.email || !bookingData.patientInfo.phone)) ||
                      (step === 3 && !bookingData.medicalInfo.condition)
                    }
                  >
                    {step === 3 ? 'Submit Request' : 'Next'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl drop-shadow-lg font-bold mb-6">
              Prefer to Book by Phone?
            </h2>
            <p className="text-xl text-white drop-shadow-md mb-8">
              Our booking team is available to assist you with scheduling your appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call {contactInfo.phone}
              </Button>
              <Button size="lg" variant="outline">
                WhatsApp {contactInfo.whatsapp}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}