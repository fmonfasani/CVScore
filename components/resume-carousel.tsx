"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  "/images/cv-aiden.png",
  "/images/cv-main.png",
  "/images/cv-maria.png",
  "/images/cv-right.png",
  "/images/cv-olivia.png",
  "/images/cv-left.png",
]

export function ResumeCarousel() {
  const [positions, setPositions] = useState(["deck-pos0", "deck-pos1", "deck-pos2", "deck-pos3", "deck-pos4", "deck-pos5"])

  const handleNext = () => {
    setPositions((prev) => {
      const newPositions = [...prev]
      newPositions.push(newPositions.shift()!)
      return newPositions
    })
  }

  const handlePrev = () => {
    setPositions((prev) => {
      const newPositions = [...prev]
      newPositions.unshift(newPositions.pop()!)
      return newPositions
    })
  }

  return (
    <div className="relative w-full h-[300px] sm:h-[400px] perspective-1000 flex items-center justify-center">
      <div className="relative w-full h-full transform-style-3d">
        {images.map((src, index) => (
          <div
            key={index}
            className={`absolute top-1/2 left-1/2 w-[160px] sm:w-[200px] md:w-[240px] aspect-[1/1.414] bg-white rounded-xl overflow-hidden shadow-2xl transition-all duration-700 ease-out border border-gray-100 ${positions[index]}`}
            onClick={() => {
              // Optional: Click to bring to front logic if needed, 
              // for now simple next/prev controls or sticking to user request
            }}
          >
            <img src={src} alt={`Resume ${index + 1}`} className="w-full h-full object-cover object-top" />
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 sm:bottom-10 left-0 right-0 flex justify-center gap-8 z-50">
        <button
          onClick={handlePrev}
          className="bg-white/80 hover:bg-blue-500 hover:text-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all transform hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="bg-white/80 hover:bg-blue-500 hover:text-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all transform hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}
