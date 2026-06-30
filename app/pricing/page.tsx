"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

export default function PricingPage() {
  const packages = [
    {
      title: "Solo Traveler",
      price: "$20",
      period: "per night",
      description: "Perfect for the independent explorer seeking authentic experiences",
      features: [
        "Private room with attached bathroom inside",
        "All meals (breakfast, lunch, dinner)",
        "Morning yoga sessions",
        "Evening campfire stories",
        "Organic farming experience",
        "Bird watching sessions",
        "Cultural exchange with family",
      ],
      popular: false,
    },
    {
      title: "Couple",
      price: "$35",
      period: "per night",
      description: "Share magical moments in the heart of the jungle",
      features: [
        "Comfortable double room",
        "All meals for two people",
        "Few lessons of Yoga and Meditation",
        "Cooking classes with mother",
        "Village cycling tours",
        "Sunset viewing spots",
      ],
      popular: true,
    },
    {
      title: "Family / Group",
      price: "$15",
      period: "per person/night",
      description: "Create lasting memories together in our family home",
      features: [
        "Multiple rooms or family room",
        "All meals for the group",
        "Group activities and games",
        "Family-style dining experience",
        "Few lessons of Yoga & Meditation",
        "Team farming activities",
        "Group discounts available",
      ],
      popular: false,
    },
  ]

  const addOns = [
    {
      name: "Jungle Safari (Full Day Walk)",
      price: "$70 per person",
      details: [
        "Includes national park permit",
        "Boating in Rapti River",
        "National park permit included",
        "2 experienced jungle guides",
        "Jungle lunch experience",
        "Bird watching session",
        "Explore 3 different jungle areas for wildlife",
      ],
    },
    {
      name: "Jungle Safari (Half Day Walk)",
      price: "$30 per person",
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
      name: "Jungle Safari (Full Day Jeep)",
      price: "$90 per person",
      details: [
        "Includes national park permit",
        "Experienced jungle guide",
        "Cookies and seasonal fruit provided",
        "Jungle lunch experience",
        "Covering the most parts of the National Park",,
      ],
    },
    {
      name: "Jungle Safari (Half Day Jeep)",
      price: "$35 per person",
      details: [
        "Includes national park permit",
        "2 experienced jungle guides",
        "Jungle breakfast experience",
        "Bird watching session",
        "Visit to a scenic part of the national park",
      ],
    },
    { name: "Cultural Program with Traditional Dance", price: "$10 per person" },
    { name: "Extended Wildlife Photography Tour", price: "$20 per person" },
    { name: "Traditional Cooking Masterclass", price: "$10 per person" },
    { name: "Village Homestay Extension", price: "$10 per person" },
    { name: "If only one person for safari", price: "20% Extra" },
  ]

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
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-gradient">Transparent Pricing</h1>
            <p className="text-xl text-stone-600 mb-8">
              You're not just booking a bed — you're booking a story, a table, a path.
            </p>
            <div className="bg-green-100 p-6 rounded-lg inline-block">
              <p className="text-green-800 font-medium text-lg">
                ✨ Long stay discounts available • Referral rewards • Seasonal offers
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-lg shadow-lg p-8 ${
                  pkg.popular ? "ring-2 ring-green-500 scale-105" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-serif mb-2">{pkg.title}</h3>
                  <div className="text-4xl font-bold text-green-700 mb-2">
                    {pkg.price}
                    <span className="text-lg font-normal text-stone-600">/{pkg.period}</span>
                  </div>
                  <p className="text-stone-600">{pkg.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-stone-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/book"
                  className={`block w-full text-center py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                    pkg.popular
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                  }`}
                >
                  Book This Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-stone-100">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">What's Always Included</h2>
            <p className="text-xl text-stone-600">Every stay comes with the full Wildflow experience</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "🏠", title: "Comfortable Stay", desc: "Clean rooms with jungle views" },
              { icon: "🍽️", title: "All Meals", desc: "Breakfast, lunch, dinner & tea" },
              { icon: "🧘‍♀️", title: "Daily Yoga", desc: "Morning sessions in nature" },
              { icon: "👨‍👩‍👧‍👦", title: "Family Time", desc: "Stories, games, conversations" },
              { icon: "🌿", title: "Nature Activities", desc: "Walks, farming, bird watching" },
              { icon: "🔥", title: "Evening Campfire", desc: "Stories under the stars" },
              { icon: "🚲", title: "Village Cycling", desc: "Explore local communities" },
              { icon: "🧘", title: "Meditation", desc: "Find peace in jungle sounds" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white p-6 rounded-lg"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-serif text-lg mb-2">{item.title}</h3>
                <p className="text-stone-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Add-ons */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Optional Add-ons</h2>
            <p className="text-xl text-stone-600">Enhance your experience with these special activities</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex justify-between items-center py-4 border-b border-stone-200 last:border-b-0"
              >
                <span className="text-stone-800 font-medium">{addon.name}</span>
                {addon.details && (
                  <ul className="text-sm text-stone-600 mt-1 list-disc list-inside">
                    {addon.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
                <span className="text-green-700 font-semibold">{addon.price}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-12 bg-amber-50 border border-amber-200 p-6 rounded-lg text-center"
          >
            <h3 className="text-xl font-serif mb-3">Special Offers </h3>
            <div className="grid md:grid-cols-3 gap-4 text-amber-800">
              <div>
                <p className="font-medium">Stay 5+ nights</p>
                <p className="text-sm">10% discount</p>
              </div>
              <div>
                <p className="font-medium">Refer a friend</p>
                <p className="text-sm">$10 credit each</p>
              </div>
              <div>
                <p className="font-medium">Return guest</p>
                <p className="text-sm">10% discount</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-green text-white">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Book Your Story?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              We'll confirm your stay personally within 24 hours and help you plan the perfect jungle experience.
            </p>
            <a href="/book" className="btn-primary bg-white text-green-800 hover:bg-stone-100">
              Start Your Journey
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
