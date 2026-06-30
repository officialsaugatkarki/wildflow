"use client"

import { useEffect, useState } from "react";
import { motion } from "framer-motion"
import { ChevronDown, Heart, Users, Utensils, TreePine, Camera, Quote } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const [showNav, setShowNav] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getTimeBasedImage = () => {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? "/assets/img97.png" : "/assets/img97.png";
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section with Time-based Background Image */}
      <section className="relative h-screen min-h-[500px] max-h-[800px] sm:max-h-none overflow-hidden">
        <Image
          src={getTimeBasedImage()}
          alt="Wildflow Homestay Background"
          fill
          className="absolute inset-0 w-full h-full object-cover object-center"
          priority
          sizes="100vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 sm:bg-black/30" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center text-center text-white safe-area-inset">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-4xl px-4 sm:px-6 w-full"
          >
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-4 sm:mb-6 leading-tight break-words">
              Welcome to Wildflow
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              Jungle Yoga Safari Homestay
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 font-light break-words">
              Where the jungle feels like home.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}>
            <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8" />
          </motion.div>
        </motion.div>
      </section>

      {/* How It Started - Our Story */}
      <section className="section-padding overflow-x-hidden">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-responsive-xl font-serif mb-4 sm:mb-6 text-gradient break-words">How It All Started</h2>
              <div className="space-y-3 sm:space-y-4 text-stone-600 leading-relaxed">
                <p className="text-responsive-sm break-words">
                  Born and raised in the heart of Chitwan, Hari grew up listening to the sounds of the jungle. As a
                  child, he would guide his father's buffalo to graze near the forest edge, dreaming of sharing the
                  magic of his homeland with the world.
                </p>
                <p className="text-responsive-sm break-words">
                  After years of working in tourism, Hari realized that travelers were missing something essential — the
                  warmth of a real Nepali home. Hotels offered comfort, but not connection. Tours showed sights, but not
                  souls.
                </p>
                <p className="text-responsive-sm break-words">
                  In 2023, with the support of his mother, father, and sister, he opened Wildflow Jungle Yoga Safari
                  Homestay. Not as a business, but as an invitation.
                </p>
                <blockquote className="border-l-4 border-green-500 pl-3 sm:pl-4 italic text-green-800 font-medium text-responsive-sm my-4 sm:my-6 break-words">
                  "We don't just offer a bed for the night. We offer our table, our stories, our morning tea, and our
                  evening conversations. When you stay with us, you become family."
                </blockquote>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2"
            >
              <div className="polaroid max-w-sm sm:max-w-md mx-auto">
                <Image
                  src="/assets/img109.png"
                  alt="Hari Adhikari and his family"
                  width={300}
                  height={400}
                  className="w-full h-auto"
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, 400px"
                />
                <p className="text-center mt-2 text-stone-600 italic text-xs sm:text-sm break-words">
                  The Adhikari Family - Your hosts at Wildflow
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Is a Homestay */}
      <section className="section-padding bg-stone-100 overflow-x-hidden">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-responsive-xl font-serif mb-4 sm:mb-6 break-words">What Is a Homestay?</h2>
            <p className="text-responsive-base text-stone-600 max-w-3xl mx-auto leading-relaxed break-words">
              A homestay isn't a hotel. It's not a service. It's an invitation into our daily rhythm, our traditions,
              and our way of life. It's where strangers become friends, and friends become family.
            </p>
          </motion.div>

          <div className="responsive-grid mb-8 sm:mb-12">
            {[
              {
                title: "No Staff, Just Family",
                description:
                  "Every meal is cooked by our mother with love passed down through generations. Every story is shared by our father who knows every tree in the forest. Every adventure is guided by hearts that call this place home.",
                image: "/assets/img78.png",
              },
              {
                title: "Shared Experiences",
                description:
                  "You don't just eat our food — you help prepare it, learning recipes that have fed our family for decades. You don't just sleep in our home — you become part of its daily heartbeat.",
                image: "/assets/img63.png",
              },
              {
                title: "Jungle's Time",
                description:
                  "We move with nature's rhythm, not the clock's demands. Sunrise yoga when the birds wake up. Afternoon rest when the sun is strongest. Evening stories when the jungle comes alive.",
                image: "/assets/img67.png",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="polaroid mb-4 sm:mb-6 hover:scale-105 transition-transform duration-300 max-w-xs sm:max-w-sm mx-auto">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={200}
                    height={250}
                    className="w-full h-auto"
                    sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, 280px"
                  />
                </div>
                <h3 className="text-responsive-lg font-serif mb-2 sm:mb-3 break-words">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed text-responsive-sm break-words">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Emotional Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-green-50 p-4 sm:p-6 lg:p-8 rounded-lg text-center max-w-3xl mx-auto"
          >
            <Quote className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-green-600 mx-auto mb-3 sm:mb-4" />
            <p className="text-lg sm:text-xl lg:text-2xl font-serif text-green-800 mb-3 sm:mb-4 italic break-words">
              "We don't offer rooms. We offer presence."
            </p>
            <p className="text-stone-600 text-responsive-sm break-words">
              In a world of quick check-ins and faster check-outs, we offer something rare: time to breathe, connect,
              and remember what it feels like to be truly welcomed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Meet the Family */}
      <section className="section-padding overflow-x-hidden">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-responsive-xl font-serif mb-4 sm:mb-6 break-words">Meet the Adhikari Family</h2>
            <p className="text-responsive-base text-stone-600 max-w-3xl mx-auto break-words">
              Four hearts, one home. Each family member brings their own magic to your Wildflow experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                name: "Hari",
                role: "Your Host, Guide & Yoga Instructor",
                description:
                  "The dreamer who started it all. Hari spent years wandering these trails, learning from the jungle itself—its birds, its stories, its silence. He’s still listening, still learning.",
                image: "/assets/img17.png",
              },
              {
                name: "Mother",
                role: "The Heart of Our Kitchen",
                description:
                  "Her hands create magic with simple ingredients. Every meal is a love letter to Nepali tradition.",
                image: "/assets/img107.png",
              },
              {
                name: "Father",
                role: "The Storyteller",
                description:
                  "Keeper of family wisdom and jungle tales. His stories by the campfire will stay with you forever.",
                image: "/assets/img88.png",
              },
              {
                name: "Sister",
                role: "The Cultural Bridge",
                description:
                  "Fluent in tradition and modernity, she helps guests understand the beautiful complexity of Nepal.",
                image: "/assets/img108.png",
              },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="polaroid mb-3 sm:mb-4 group-hover:scale-105 transition-transform duration-300 max-w-xs mx-auto">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={250}
                    height={300}
                    className="w-full h-auto"
                    sizes="(max-width: 640px) 200px, (max-width: 768px) 220px, (max-width: 1024px) 180px, 200px"
                  />
                </div>
                <h3 className="text-responsive-lg font-serif mb-1 break-words">{member.name}</h3>
                <p className="text-green-600 font-medium mb-2 text-responsive-sm break-words">{member.role}</p>
                <p className="text-stone-600 text-responsive-xs leading-relaxed break-words">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding bg-stone-100">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">What We Offer</h2>
            <p className="text-xl text-stone-600">
              Five pillars of authentic experience, woven together by love and tradition.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <TreePine className="w-8 h-8" />,
                title: "Jungle Safari",
                description:
                  "Explore Chitwan National Park with guides who grew up in its shadows. See rhinos, elephants, and exotic birds in their natural kingdom.",
                color: "bg-green-100 text-green-700",
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Daily Yoga",
                description:
                  "Morning sessions as the jungle awakens. Find your center surrounded by nature's symphony, guided by ancient wisdom.",
                color: "bg-purple-100 text-purple-700",
              },
              {
                icon: <Utensils className="w-8 h-8" />,
                title: "Authentic Food",
                description:
                  "Meals made from our garden and local farms. Taste Nepal through recipes passed down through generations of mothers.",
                color: "bg-orange-100 text-orange-700",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Cultural Exchange",
                description:
                  "Learn traditional dances, participate in local festivals, and understand the rich tapestry of Nepali culture.",
                color: "bg-blue-100 text-blue-700",
              },
              {
                icon: <Camera className="w-8 h-8" />,
                title: "Nature Photography",
                description:
                  "Capture the untamed beauty of Chitwan. From sunrise mists to wildlife encounters, every moment is picture-perfect.",
                color: "bg-amber-100 text-amber-700",
              },
              {
                icon: <TreePine className="w-8 h-8" />,
                title: "Peaceful Stays",
                description:
                  "Sleep to jungle lullabies, wake to mountain views. Simple comfort in harmony with nature's rhythm.",
                color: "bg-teal-100 text-teal-700",
              },
            ].map((offering, index) => (
              <motion.div
                key={offering.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div
                  className={`w-16 h-16 ${offering.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {offering.icon}
                </div>
                <h3 className="text-xl font-serif mb-3">{offering.title}</h3>
                <p className="text-stone-600 leading-relaxed">{offering.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="section-padding gradient-green text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Our Promise to You</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-serif mb-3">Authentic Connection</h3>
                <p className="text-green-100">
                  No scripted interactions. Every conversation, every shared meal, every moment is genuine and from the
                  heart.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-serif mb-3">Sustainable Tourism</h3>
                <p className="text-green-100">
                  Your visit directly supports our family and local community. Tourism that gives back, not takes away.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-xl font-serif mb-3">Unforgettable Memories</h3>
                <p className="text-green-100">
                  You'll leave with more than photos. You'll carry stories, friendships, and a piece of Nepal in your
                  heart.
                </p>
              </div>
            </div>

            <blockquote className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
              "In our home, you're not a guest passing through. You're family coming home."
            </blockquote>
            <p className="text-green-100 text-lg">— The Adhikari Family</p>
          </motion.div>
        </div>
      </section>

      {/* Visual Previews */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Experience Wildflow</h2>
            <p className="text-xl text-stone-600">Ready to dive deeper? Explore what awaits you in our jungle home.</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Experiences Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href="/experiences" className="block">
                <div className="relative overflow-hidden rounded-lg mb-6 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/assets/img70.png"
                    alt="Jungle experiences preview"
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-serif mb-2">Jungle Adventures</h3>
                    <p className="text-green-100">Safari • Yoga • Nature • Culture</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">Explore →</span>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  From sunrise yoga to thrilling safaris, every experience connects you deeper with nature and yourself.
                </p>
              </Link>
            </motion.div>

            {/* Food & Stay Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href="/food-stay" className="block">
                <div className="relative overflow-hidden rounded-lg mb-6 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/assets/img75.png"
                    alt="Food and accommodation preview"
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-serif mb-2">Food & Comfort</h3>
                    <p className="text-green-100">Homegrown • Homemade • Heartfelt</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">Discover →</span>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  Taste Nepal through family recipes and rest in simple comfort surrounded by jungle serenity.
                </p>
              </Link>
            </motion.div>

            {/* Booking Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href="/book" className="block">
                <div className="relative overflow-hidden rounded-lg mb-6 group-hover:scale-105 transition-transform duration-500 bg-gradient-to-br from-green-600 to-green-800 p-8 text-white h-64 flex flex-col justify-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
                  <div className="relative z-10 text-center">
                    <h3 className="text-2xl font-serif mb-4">Start Your Journey</h3>
                    <div className="text-3xl font-bold mb-2">From $20</div>
                    <p className="text-green-100 mb-4">per person/night</p>
                    <div className="text-sm space-y-1">
                      <div>✓ All meals included</div>
                      <div>✓ Family experiences</div>
                      <div>✓ Yoga & meditation</div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">Book →</span>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  Ready to become part of our family? Your jungle adventure is just a booking away.
                </p>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-stone-100">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Quote className="w-16 h-16 text-green-600 mx-auto mb-6" />
            <blockquote className="text-2xl md:text-3xl font-serif text-stone-800 mb-8 italic leading-relaxed">
              "Wildflow isn't just a place to stay — it's a place to belong. The Adhikari family doesn't just host you;
              they adopt you. I came as a traveler and left as family."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-stone-300 rounded-full"></div>
              <div className="text-left">
                <p className="font-medium text-stone-800">Sarah M.</p>
                <p className="text-stone-600 text-sm">Solo Traveler from Australia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="section-padding gradient-green text-white">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Your Jungle Family Awaits</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-green-100">
              Every story needs a beginning. Every journey needs a first step. Every family needs new members. Your
              chapter with us starts now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book" className="btn-primary bg-white text-green-800 hover:bg-stone-100 text-lg px-8 py-4">
                Book Your Stay
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-green-800 transition-all duration-300 text-lg"
              >
                Ask Questions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
