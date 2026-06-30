"use client"

import { motion } from "framer-motion"

export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-max max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-5xl font-serif mb-8 text-gradient">Privacy Policy</h1>
            <p className="text-stone-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-stone max-w-none">
              <h2 className="text-2xl font-serif mb-4">Our Commitment to Your Privacy</h2>
              <p className="mb-6">
                At Wildflow Jungle Yoga Safari Homestay, we respect your privacy and are committed to protecting your
                personal information. This policy explains how we collect, use, and safeguard your data.
              </p>

              <h3 className="text-xl font-serif mb-3">Information We Collect</h3>
              <ul className="mb-6 space-y-2">
                <li>Contact information (name, email, phone number)</li>
                <li>Booking details (dates, preferences, special requirements)</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Communication records (emails, messages, feedback)</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">How We Use Your Information</h3>
              <ul className="mb-6 space-y-2">
                <li>To process and confirm your bookings</li>
                <li>To communicate about your stay and provide customer service</li>
                <li>To improve our services and guest experience</li>
                <li>To send occasional updates about our homestay (with your consent)</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">Data Protection</h3>
              <p className="mb-6">
                We implement appropriate security measures to protect your personal information. Your data is stored
                securely and is only accessible to authorized family members who need it to provide our services.
              </p>

              <h3 className="text-xl font-serif mb-3">Your Rights</h3>
              <ul className="mb-6 space-y-2">
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">Contact Us</h3>
              <p>
                If you have any questions about this privacy policy or your personal data, please contact us at{" "}
                <a href="mailto:info@wildflow.com" className="text-green-600 hover:text-green-700">
                  info@wildflow.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
