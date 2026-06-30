"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { X, Play } from "lucide-react"

const experiences = [
  {
    id: "jungle-safari",
    title: "Jungle Safari",
    image: "/assets/img70.png",
    video: "/assets/img45.png",
    description: "Explore Chitwan National Park and spot rhinos, elephants, and exotic birds in their natural habitat.",
    extra: true,
  },
  {
    id: "nature-walk",
    title: "Nature Walk",
    image: "/assets/img73.png",
    video: "/assets/img45.png",
    description: "Gentle walks through local forests, learning about medicinal plants and jungle sounds.",
    extra: false,
  },
  {
    id: "cycling",
    title: "Village Cycling",
    image: "/assets/img91.png",
    video: "/assets/img45.png",
    description: "Cycle through rural villages, meet locals, and experience authentic Nepali countryside.",
    extra: false,
  },
  {
    id: "organic-farming",
    title: "Organic Farming",
    image: "/assets/img106.png",
    video: "/assets/img45.png",
    description: "Join our family in tending to organic vegetables that will appear on your dinner table.",
    extra: false,
  },
  {
    id: "bird-watching",
    title: "Bird Watching",
    image: "/assets/img85.png",
    video: "/assets/img45.png",
    description: "Early morning bird watching sessions to spot over 650+ species in the Chitwan region.",
    extra: false,
  },
  {
    id: "campfire",
    title: "Evening Campfire",
    image: "/assets/img28.png",
    video: "/assets/img45.png",
    description: "Share stories, traditional songs, and warm conversations under the starlit sky.",
    extra: false,
  },
  {
    id: "meditation",
    title: "Meditation",
    image: "/assets/img87.png",
    video: "/assets/img45.png",
    description: "Find inner peace with guided meditation sessions surrounded by nature's symphony.",
    extra: false,
  },
  {
    id: "cultural-program",
    title: "Cultural Programs",
    image: "/assets/img42.png",
    video: "/assets/img45.png",
    description: "Experience traditional Tharu dance, music, and learn about local customs and traditions.",
    extra: true,
  },
]

export default function ExperiencesPage() {
  const [selectedExperience, setSelectedExperience] = useState<(typeof experiences)[0] | null>(null)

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
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-gradient">Jungle Experiences</h1>
            <p className="text-xl text-stone-600 mb-8">
              We go by the jungle's time — not the clock. Some activities may shift based on nature and availability.
            </p>
            <div className="bg-green-100 p-4 rounded-lg inline-block">
              <p className="text-green-800 font-medium">
                🌿 All experiences are guided by our family with love and local knowledge
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedExperience(experience)}
              >
                <div className="polaroid hover:scale-105 transition-transform duration-300">
                  <div className="relative">
                    <Image
                      src={experience.image || "/placeholder.svg"}
                      alt={experience.title}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                    {experience.extra && (
                      <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded text-sm font-medium">
                        Extra Cost
                      </div>
                    )}
                  </div>
                  <div className="mt-3">
                    <h3 className="text-xl font-serif mb-2">{experience.title}</h3>
                    <p className="text-stone-600 text-sm">{experience.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedExperience && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative">
              <button
                onClick={() => setSelectedExperience(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video bg-stone-200 relative">
                <Image
                  src={selectedExperience.video || "/placeholder.svg"}
                  alt={selectedExperience.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white/80" />
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-serif mb-4">{selectedExperience.title}</h2>
                <p className="text-stone-600 mb-4">{selectedExperience.description}</p>

                {selectedExperience.extra && (
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                    <p className="text-amber-800 font-medium">Additional Cost Activity</p>
                    <p className="text-amber-700 text-sm">
                      This experience requires an additional fee. We'll discuss pricing when you book.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
