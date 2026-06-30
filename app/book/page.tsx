"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { BookingFormSteps } from "@/components/booking-form-steps"

export default function BookPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "2",
    addons: [] as string[],
    notes: "",
  })

  const addons = [
    { id: "safari", name: "Jungle Safari (Full Day Jeep)", price: "$25 per person" },
    { id: "cultural", name: "Cultural Program with Traditional Dance", price: "$15 per group" },
    { id: "photography", name: "Extended Nature Photography Tour", price: "$20 per person" },
    { id: "cooking", name: "Traditional Cooking Masterclass", price: "$10 per person" },
  ]

  const handleAddonChange = (addonId: string) => {
    setFormData((prev) => ({
      ...prev,
      addons: prev.addons.includes(addonId) ? prev.addons.filter((id) => id !== addonId) : [...prev.addons, addonId],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-green-50 to-stone-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-gradient">Book Your Stay</h1>
            <p className="text-xl text-stone-600">
              Ready to become part of our family story? Let's plan your perfect jungle experience together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding">
        <div className="container-max">
          <BookingFormSteps formData={formData} setFormData={setFormData} onSubmit={handleSubmit} />
        </div>
      </section>
    </div>
  )
}
