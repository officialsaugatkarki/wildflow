"use client"

// @ts-ignore
import emailjs from "@emailjs/browser";

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Users, Check, CreditCard } from "lucide-react"
import { AnimatePresence } from "framer-motion"

interface BookingFormData {
  name: string
  email: string
  phone: string
  checkin: string
  checkout: string
  guests: string
  addons: string[]
  notes: string
}

interface BookingFormStepsProps {
  formData: BookingFormData
  setFormData: (data: BookingFormData) => void
  onSubmit: (e: React.FormEvent) => void
}

export function BookingFormSteps({ formData, setFormData, onSubmit }: BookingFormStepsProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const addons = [
    {
      id: "walk",
      name: "Jungle Safari (Full Day Walk)",
      price: "$70 per person",
      popular: true,
      details: [
        "Boating in Rapti River",
        "National park permit included",
        "2 experienced jungle guides",
        "Jungle lunch experience",
        "Bird watching session",
        "Explore 3 different jungle areas for wildlife",
      ],
    },
    {
      id: "safari",
      name: "Jungle Safari (Half Day Walk)",
      price: "$30 per person",
      popular: true,
      details: [
        "Includes national park permit",
        "2 experienced jungle guides",
        "Jungle breakfast experience",
        "Bird watching session",
        "Visit to a scenic part of the national park",
        "Includes national park permit",
      ],
    },
    {
      id: "full",
      name: "Jungle Safari (Full Day Jeep)",
      price: "$90 per person",
      popular: true,
      details: [
        "Includes national park permit",
        "Experienced jungle guide",
        "Cookies and seasonal fruit provided",
        "Jungle lunch experience",
        "Covering the most parts of the National Park",
      ],
    },
    {
      id: "half",
      name: "Jungle Safari (Half Day Jeep)",
      price: "$35 per person",
      popular: true,
      details: [
        "2 experienced jungle guides",
        "Jungle breakfast experience",
        "Bird watching session",
        "Visit to a scenic part of the national park",
      ],
    },
    { id: "cultural", name: "Cultural Program with Traditional Dance", price: "$15 per group", popular: false },
    { id: "photography", name: "Extended Nature Photography Tour", price: "$20 per person", popular: false },
    { id: "cooking", name: "Traditional Cooking Masterclass", price: "$10 per person", popular: true },
    { id: "village", name: "Village Homestay Extension", price: "$30 per person", popular: false },
  ]

  const handleAddonChange = (addonId: string) => {
    setFormData({
      ...formData,
      addons: formData.addons.includes(addonId)
        ? formData.addons.filter((id) => id !== addonId)
        : [...formData.addons, addonId],
    })
  }

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone
      case 2:
        return formData.checkin && formData.checkout && formData.guests
      case 3:
        return true // Optional step
      case 4:
        return true // Final review
      default:
        return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const addonDetails = formData.addons
      .map((id) => {
        const addon = addons.find((a) => a.id === id);
        return addon ? `${addon.name} - ${addon.price}` : "";
      })
      .join(", ");

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      checkin: formData.checkin,
      checkout: formData.checkout,
      guests: formData.guests,
      addons: addonDetails || "None",
      notes: formData.notes || "None",
    };

    emailjs
      .send("service_in93lpa", "template_y64nnqs", templateParams, "gnNeiCrmqGDFxecmU")
      .then(() => {
        setShowSuccessModal(true);
        setCurrentStep(1);
        onSubmit(e);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        onSubmit(e);
      });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all duration-300 ${
                  step <= currentStep ? "bg-green-600 text-white" : "bg-stone-200 text-stone-500"
                }`}
              >
                {step < currentStep ? <Check className="w-5 h-5" /> : step}
              </div>
              {step < totalSteps && (
                <div
                  className={`h-1 w-full mx-2 transition-all duration-300 ${
                    step < currentStep ? "bg-green-600" : "bg-stone-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="text-center text-stone-600">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-serif mb-6">Tell Us About Yourself</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-stone-700 font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-stone-700 font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="+977 or your country code"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Stay Details */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-serif mb-6">Plan Your Stay</h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-stone-700 font-medium mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Check-in Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkin}
                    onChange={(e) => setFormData({ ...formData, checkin: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Check-out Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkout}
                    onChange={(e) => setFormData({ ...formData, checkout: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-2 flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    Number of Guests *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Stay Duration Display */}
              {formData.checkin && formData.checkout && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <div className="text-green-800 font-medium">
                    Stay Duration:{" "}
                    {Math.ceil(
                      (new Date(formData.checkout).getTime() - new Date(formData.checkin).getTime()) /
                        (1000 * 60 * 60 * 24),
                    )}{" "}
                    nights
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 3: Add-ons */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-serif mb-6">Enhance Your Experience</h2>
              <p className="text-stone-600 mb-6">Select optional activities to make your stay even more memorable</p>

              <div className="space-y-4">
                {addons.map((addon) => (
                  <label
                    key={addon.id}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      formData.addons.includes(addon.id)
                        ? "border-green-500 bg-green-50"
                        : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.addons.includes(addon.id)}
                      onChange={() => handleAddonChange(addon.id)}
                      className="w-5 h-5 text-green-600 border-stone-300 rounded focus:ring-green-500"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-stone-800">{addon.name}</span>
                        {addon.popular && (
                          <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">Popular</span>
                        )}
                      </div>
                      <div className="text-green-600 font-semibold">{addon.price}</div>
                      {addon.details && (
                        <ul className="mt-1 text-sm text-stone-600 list-disc list-inside">
                          {addon.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Review & Notes */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              {/* Booking Summary */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-serif mb-6 flex items-center">
                  <CreditCard className="w-6 h-6 mr-3" />
                  Booking Summary
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-3">Guest Information</h3>
                    <div className="space-y-2 text-stone-600">
                      <p>
                        <strong>Name:</strong> {formData.name}
                      </p>
                      <p>
                        <strong>Email:</strong> {formData.email}
                      </p>
                      <p>
                        <strong>Phone:</strong> {formData.phone}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Stay Details</h3>
                    <div className="space-y-2 text-stone-600">
                      <p>
                        <strong>Check-in:</strong> {formData.checkin}
                      </p>
                      <p>
                        <strong>Check-out:</strong> {formData.checkout}
                      </p>
                      <p>
                        <strong>Guests:</strong> {formData.guests}
                      </p>
                    </div>
                  </div>
                </div>

                {formData.addons.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">Selected Add-ons</h3>
                    <ul className="space-y-2">
                      {formData.addons.map((addonId) => {
                        const addon = addons.find((a) => a.id === addonId)
                        return addon ? (
                          <li key={addonId} className="flex justify-between text-stone-600">
                            <span>{addon.name}</span>
                            <span className="font-medium">{addon.price}</span>
                          </li>
                        ) : null
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* Special Notes */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-xl font-serif mb-4">Special Notes</h3>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Any dietary restrictions, late arrival times, special requests, or questions for our family..."
                />
              </div>

              {/* Confirmation Message */}
              <div className="bg-green-50 border border-green-200 p-6 rounded-lg text-center">
                <p className="text-green-800 font-medium text-lg mb-2">
                  We'll confirm your stay personally within 24 hours
                </p>
                <p className="text-green-700">
                  Our family will reach out to discuss any special arrangements and answer your questions.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === 1
                ? "bg-stone-100 text-stone-400 cursor-not-allowed"
                : "bg-stone-200 text-stone-700 hover:bg-stone-300"
            }`}
          >
            Previous
          </button>

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={!isStepValid(currentStep)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isStepValid(currentStep) ? "btn-primary" : "bg-stone-300 text-stone-500 cursor-not-allowed"
              }`}
            >
              Next Step
            </button>
          ) : (
            <button type="submit" className="btn-primary px-8 py-3 text-lg">
              Send Booking Request
            </button>
          )}
        </div>
      
      </form>

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-green-700 mb-4">Booking Request Sent ✅</h2>
            <p className="text-stone-600 mb-6">Thank you for your interest! We'll get back to you shortly with confirmation and next steps.</p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="btn-primary px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
