import React, { useState, useEffect } from 'react'

const TypewriterEffect = ({ 
  texts = ['Full Stack Developer', 'Software Engineer', '1337 School Graduate', 'Problem Solver'], 
  speed = 100,
  deleteSpeed = 50,
  pauseTime = 2000 
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    const currentText = texts[currentTextIndex]
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (currentCharIndex < currentText.length) {
          setDisplayText(currentText.slice(0, currentCharIndex + 1))
          setCurrentCharIndex(currentCharIndex + 1)
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), pauseTime)
        }
      } else {
        // Deleting
        if (currentCharIndex > 0) {
          setDisplayText(currentText.slice(0, currentCharIndex - 1))
          setCurrentCharIndex(currentCharIndex - 1)
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false)
          setCurrentTextIndex((currentTextIndex + 1) % texts.length)
        }
      }
    }, isDeleting ? deleteSpeed : speed)

    return () => clearTimeout(timeout)
  }, [currentTextIndex, currentCharIndex, isDeleting, texts, speed, deleteSpeed, pauseTime])

  return (
    <span className="relative">
      {displayText}
      <span className="animate-pulse text-primary-500 dark:text-primary-400">|</span>
    </span>
  )
}

export default TypewriterEffect
