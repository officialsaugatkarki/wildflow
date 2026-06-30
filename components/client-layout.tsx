"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { CustomLoader } from "@/components/custom-loader"

interface ClientLayoutProps {
  children: React.ReactNode
}

export const ClientLayout = ({ children }: ClientLayoutProps) => {
  const [showLoader, setShowLoader] = useState(false)

  useEffect(() => {
    // Check if this is the first visit
    const hasVisited = sessionStorage.getItem("wildflow-visited")

    if (!hasVisited) {
      setShowLoader(true)
      sessionStorage.setItem("wildflow-visited", "true")
    }
  }, [])

  const handleLoaderComplete = () => {
    setShowLoader(false)
  }

  return (
    <>
      {showLoader && <CustomLoader onComplete={handleLoaderComplete} />}
      <Navigation />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
