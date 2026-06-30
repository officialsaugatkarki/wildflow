"use client"

import { motion } from "framer-motion"

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-max max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-5xl font-serif mb-8 text-gradient">Terms of Service</h1>
            <p className="text-stone-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-stone max-w-none">
              <h2 className="text-2xl font-serif mb-4">Welcome to Our Family</h2>
              <p className="mb-6">
                These terms outline the agreement between you and Wildflow Jungle Yoga Safari Homestay. By booking with
                us, you agree to these terms and become part of our extended family.
              </p>

              <h3 className="text-xl font-serif mb-3">Booking and Payment</h3>
              <ul className="mb-6 space-y-2">
                <li>Bookings are confirmed upon receipt of deposit or full payment</li>
                <li>Cancellations made 7+ days in advance receive full refund</li>
                <li>Cancellations within 7 days are subject to 50% charge</li>
                <li>No-shows are charged the full amount</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">House Rules</h3>
              <ul className="mb-6 space-y-2">
                <li>Respect our family home and other guests</li>
                <li>Follow local customs and traditions</li>
                <li>Participate in family meals and activities with an open heart</li>
                <li>Help maintain the peaceful atmosphere of our homestay</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">What's Included</h3>
              <ul className="mb-6 space-y-2">
                <li>Accommodation in family home</li>
                <li>All meals prepared by our family</li>
                <li>Basic activities (yoga, nature walks, farming)</li>
                <li>Cultural exchange and family time</li>
              </ul>

              <h3 className="text-xl font-serif mb-3">Additional Activities</h3>
              <p className="mb-6">
                Some activities like jungle safaris and cultural programs require additional fees. These will be
                discussed and agreed upon during booking or arrival.
              </p>

              <h3 className="text-xl font-serif mb-3">Liability</h3>
              <p className="mb-6">
                While we take every precaution for your safety, guests participate in activities at their own risk. We
                recommend travel insurance for all visitors.
              </p>

              <h3 className="text-xl font-serif mb-3">Contact</h3>
              <p>
                Questions about these terms? Contact us at{" "}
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
