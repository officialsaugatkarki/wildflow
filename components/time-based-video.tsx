"use client"

import { useState, useEffect } from "react"

export function TimeBasedVideo() {
  const [isDayTime, setIsDayTime] = useState(true)

  useEffect(() => {
    const checkTime = () => {
      // Nepal is UTC+5:45
      const now = new Date()
      const nepalTime = new Date(now.getTime() + 5.75 * 60 * 60 * 1000)
      const hour = nepalTime.getHours()

      // Day video: 5:30 AM to 6:30 PM (5.5 to 18.5)
      setIsDayTime(hour >= 5.5 && hour < 18.5)
    }

    checkTime()
    const interval = setInterval(checkTime, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0">
      {isDayTime ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/placeholder.svg?height=1080&width=1920"
        >
          <source src="/day-video.webm" type="video/webm" />
          <source src="/day-video.mp4" type="video/mp4" />
        </video>
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/placeholder.svg?height=1080&width=1920"
        >
          <source src="/night-video.webm" type="video/webm" />
          <source src="/night-video.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  )
}
