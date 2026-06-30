"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function FoodStayPage() {
  const meals = [
    {
      title: "Traditional Dal Bhat",
      image: "/assets/img89.png",
      description: "Our signature meal - lentil soup, rice, vegetables, and pickles, all grown in our garden.",
    },
    {
      title: "Fresh Garden Vegetables",
      image: "/assets/img95.png",
      description: "Seasonal vegetables picked fresh from our organic garden every morning.",
    },
    {
      title: "Stories Around the Fire",
      image: "/assets/img28.png",
      description: "Warm, freshly baked bread made the traditional way by our mother.",
    },
    {
      title: "Walks Without a Map ",
      image: "/assets/img83.png",
      description: "Regional Tharu cuisine and seasonal specialties unique to our area.",
    },
  ]

  const rooms = [
    {
      title: "Cozy Family Rooms",
      image: "/assets/img100.png",
      description: "Simple, clean rooms with comfortable beds and nature's soundtrack as your lullaby.",
    },
    {
      title: "Jungle View Balcony",
      image: "/assets/img101.png",
      description: "Wake up to breathtaking jungle views and the sounds of exotic birds.",
    },
    {
      title: "Shared Spaces",
      image: "/assets/img102.png",
      description: "Common areas where stories are shared and friendships are born.",
    },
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
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-gradient">Eat Local. Sleep Peaceful.</h1>
            <p className="text-xl text-stone-600">
              Every meal tells a story. Every room holds dreams. Experience authentic Nepali hospitality where comfort
              comes from the heart, not luxury.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Food Section */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Homegrown. Homemade. Heartfelt.</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Our mother cooks every meal with ingredients from our garden or local farmers. You don't just eat our food
              — you share our table, our stories, and our traditions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {meals.map((meal, index) => (
              <motion.div
                key={meal.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="polaroid group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={meal.image || "/placeholder.svg"}
                    alt={meal.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="mt-3">
                    <h3 className="text-xl font-serif mb-2">{meal.title}</h3>
                    <p className="text-stone-600 text-sm">{meal.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-green-50 p-8 rounded-lg text-center"
          >
            <h3 className="text-2xl font-serif mb-4">What's Included</h3>
            <div className="grid md:grid-cols-3 gap-6 text-stone-700">
              <div>
                <div className="text-3xl mb-2">🍽️</div>
                <p className="font-medium">All Meals</p>
                <p className="text-sm">Breakfast, lunch, dinner, and tea</p>
              </div>
              <div>
                <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                <p className="font-medium">Family Style</p>
                <p className="text-sm">Eat together, share stories</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🌱</div>
                <p className="font-medium">Organic & Local</p>
                <p className="text-sm">Fresh from our garden</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stay Section */}
      <section className="section-padding bg-stone-100">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Simple. Clean. Peaceful.</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              No fancy hotel beds, but clean, comfortable rooms where you'll sleep to the gentle sounds of the jungle
              and wake to mountain views that take your breath away.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <motion.div
                key={room.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="polaroid group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={room.image || "/placeholder.svg"}
                    alt={room.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="mt-3">
                    <h3 className="text-xl font-serif mb-2">{room.title}</h3>
                    <p className="text-stone-600 text-sm">{room.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-12 bg-white p-8 rounded-lg text-center"
          >
            <h3 className="text-2xl font-serif mb-4">Room Features</h3>
            <div className="grid md:grid-cols-4 gap-6 text-stone-700">
              <div>
                <div className="text-3xl mb-2">🛏️</div>
                <p className="font-medium">Comfortable Beds</p>
                <p className="text-sm">Clean linens, cozy blankets</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🌄</div>
                <p className="font-medium">Nature Views</p>
                <p className="text-sm">Jungle and mountain vistas</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🚿</div>
                <p className="font-medium">Private Bathroom</p>
                <p className="text-sm">Hot water, basic amenities</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🔌</div>
                <p className="font-medium">Basic Amenities</p>
                <p className="text-sm">Electricity, fan, storage</p>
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
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Experience Authentic Nepal?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Book your stay and become part of our family story. Every meal, every conversation, every sunrise will
              become a cherished memory.
            </p>
            <a href="/book" className="btn-primary bg-white text-green-800 hover:bg-stone-100">
              Book Your Stay
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
