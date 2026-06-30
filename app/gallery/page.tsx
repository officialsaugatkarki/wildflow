"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ImageGallery } from "@/components/image-gallery"

const categories = [
  {
    id: "homestay",
    name: "Homestay",
    thumbnail: "/assets/img53.png",
    images: [
      { src: "/assets/img97.png", alt: "Homestay exterior" },
      {
        group: "Room",
        images: [
          { src: "/assets/img100.png", alt: "Room" },
          { src: "/assets/img111.png", alt: "Room" },
          { src: "/assets/img112.png", alt: "Room" },
        ],
      },
      { src: "/assets/img102.png", alt: "Common area" },
      { src: "/assets/img101.png", alt: "Balcony view" },
    ],
  },
  {
    id: "food",
    name: "Food",
    thumbnail: "/assets/img75.png",
    images: [
      { src: "/assets/img99.png", alt: "Dal bhat meal" },
      { src: "/assets/img93.png", alt: "Garden vegetables" },
      { src: "/assets/img98.png", alt: "Homemade Meal" },
      { src: "/assets/img89.png", alt: "Family meal" },
    ],
  },
  {
    id: "nature",
    name: "Nature",
    thumbnail: "/assets/img62.png",
    images: [
      { src: "/assets/img72.png", alt: "Jungle canopy" },
      { src: "/assets/img104.png", alt: "Sunset views" },
      { src: "/assets/img94.png", alt: "Jungle sunrise" },
      { src: "/assets/img37.png", alt: "Forest river" },
    ],
  },
  {
    id: "wildlife",
    name: "Wildlife",
    thumbnail: "/assets/img60.png",
    images: [
      {
        group: "Rhinoceros",
        images: [
          { src: "/assets/img49.png", alt: "Rhinoceros" },
          { src: "/assets/img50.png", alt: "Rhinoceros" },
          { src: "/assets/img24.png", alt: "Rhinoceros" },
          { src: "/assets/img22.png", alt: "Rhinoceros" },
          { src: "/assets/img8.png", alt: "Rhinoceros" },
        ],
      },
      {
        group: "Jungle Birds",
        images: [
          { src: "/assets/img33.png", alt: "Jungle Birds" },
          { src: "/assets/img1.png", alt: "Jungle Birds" },
          { src: "/assets/img27.png", alt: "Jungle Birds" },
          { src: "/assets/img40.png", alt: "Jungle Birds" },
          { src: "/assets/img51.png", alt: "Jungle Birds" },
          { src: "/assets/img57.png", alt: "Jungle Birds" },
        ],
      },
      {
        group: "Wild Elephants",
        images: [
          { src: "/assets/img26.png", alt: "Wild Elephants" },
          { src: "/assets/img25.png", alt: "Wild Elephants" },
        ],
      },
      {
        group: "Tiger",
        images: [
          { src: "/assets/img79.png", alt: "Bengal Tiger" },
          { src: "/assets/img7.png", alt: "Bengal Tiger" },
          { src: "/assets/img0.png", alt: "Bengal Tiger" },
          { src: "/assets/img9.png", alt: "Bengal Tiger" },
          { src: "/assets/img59.png", alt: "Bengal Tiger" },
        ],
      },
      {
        group: "Snake",
        images: [
          { src: "/assets/img30.png", alt: "Snake" },
          { src: "/assets/img31.png", alt: "Snake" },
          { src: "/assets/img13.png", alt: "Snake" },
        ],
      },
      {
        group: "Crocodile / Alligator",
        images: [
          { src: "/assets/img52.png", alt: "Crocodile / Alligator" },
          { src: "/assets/img11.png", alt: "Crocodile" },
          { src: "/assets/img56.png", alt: "Crocodile" },
        ],
      },
      {
        group: "Bear",
        images: [
          { src: "/assets/img20.png", alt: "Bear" },
          { src: "/assets/img21.png", alt: "Bear" },
        ],
      },
    ],
  },
  {
    id: "activities",
    name: "Activities",
    thumbnail: "/assets/img70.png",
    images: [
      { src: "/assets/img90.png", alt: "yoga" },
      { src: "/assets/img91.png", alt: "Village cycling" },
      { src: "/assets/img28.png", alt: "Campfire stories" },
      { src: "/assets/img87.png", alt: "River meditation" },
    ],
  },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("homestay")
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; group?: string } | null>(null)

  const activeImages = categories.find((cat) => cat.id === activeCategory)?.images || []

  const flattenedImages = activeImages.flatMap((item) =>
    "group" in item
      ? [{ ...item.images[0], group: item.group }]
      : [item]
  );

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
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-gradient">Gallery</h1>
            <p className="text-xl text-stone-600">
              Memories captured, stories shared. See the magic of Wildflow through the eyes of our guests.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="section-padding">
        <div className="container-max">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group relative overflow-hidden rounded-lg transition-all duration-300 ${
                  activeCategory === category.id ? "ring-2 ring-green-500 scale-105" : "hover:scale-105"
                }`}
              >
                <div className="w-24 h-24 relative">
                  <Image
                    src={category.thumbnail || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeCategory === category.id ? "bg-green-500/20" : "bg-black/20 group-hover:bg-black/10"
                    }`}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-sm py-1 px-2 text-center">
                  {category.name}
                </div>
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {flattenedImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="polaroid cursor-pointer group"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                </div>
                <p className="text-center mt-2 text-stone-600 text-sm">{image.alt}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Image Gallery Modal */}
      <ImageGallery
        images={
          selectedImage?.group
            ? activeImages.find((g) => g.group === selectedImage.group)?.images || []
            : flattenedImages
        }
        isOpen={!!selectedImage}
        currentIndex={selectedImage ? (selectedImage.group ? (activeImages.find((g) => g.group === selectedImage.group)?.images.findIndex((img) => img.src === selectedImage.src) ?? 0) : flattenedImages.findIndex((img) => img.src === selectedImage.src)) : 0}
        onClose={() => setSelectedImage(null)}
        onNext={() => {
          if (!selectedImage) return;
          if (selectedImage.group) {
            const groupImages = activeImages.find((g) => g.group === selectedImage.group)?.images || [];
            const currentIdx = groupImages.findIndex((img) => img.src === selectedImage.src);
            const nextIdx = (currentIdx + 1) % groupImages.length;
            setSelectedImage({ ...groupImages[nextIdx], group: selectedImage.group });
          } else {
            const currentIdx = flattenedImages.findIndex((img) => img.src === selectedImage.src);
            const nextIdx = (currentIdx + 1) % flattenedImages.length;
            setSelectedImage(flattenedImages[nextIdx]);
          }
        }}
        onPrev={() => {
          if (!selectedImage) return;
          if (selectedImage.group) {
            const groupImages = activeImages.find((g) => g.group === selectedImage.group)?.images || [];
            const currentIdx = groupImages.findIndex((img) => img.src === selectedImage.src);
            const prevIdx = currentIdx === 0 ? groupImages.length - 1 : currentIdx - 1;
            setSelectedImage({ ...groupImages[prevIdx], group: selectedImage.group });
          } else {
            const currentIdx = flattenedImages.findIndex((img) => img.src === selectedImage.src);
            const prevIdx = currentIdx === 0 ? flattenedImages.length - 1 : currentIdx - 1;
            setSelectedImage(flattenedImages[prevIdx]);
          }
        }}
      />
    </div>
  )
}
