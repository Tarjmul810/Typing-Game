import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import TextDisplay from './TextDisplay'
import ResultBox from './ResultBox'

function App() {


  const sentences = [
    'Practice makes progress, not perfection.',
    'The quick brown fox jumps over the lazy dog.',
    'A journey of a thousand miles begins with a single step.',
    'To be or not to be, that is the question.',
    'All that glitters is not gold.',
    'A picture is worth a thousand words.',]

  let [textToType, setTextToType] = useState('Practice makes progress, not perfection.')
  let [userInput, setUserInput] = useState('')
  let [startTime, setStartTime] = useState(null)
  let [endTime, setEndTime] = useState(null)
  let [liveWPM, setLiveWPM] = useState(0)
  let [liveAccuracy, setLiveAccuracy] = useState(100)
  let handleChange = (e) => {
    const value = e.target.value

    let lastIndex = value.length - 1
    let expectedChar = textToType[lastIndex]
    let typedChar = value[lastIndex]
    
    setUserInput(value)
    if (value.length === 1 && !startTime) {
      setStartTime(Date.now())
    }

    if (value.length > 1 && !endTime) {
      let elapsedTime = (Date.now() - startTime) / 60000
      let wordsPerMinute = Math.round((value.length / 5) / elapsedTime)
      setLiveWPM(wordsPerMinute)

    }
    if (value.length === textToType.length) {
      setEndTime(Date.now())
    }

    let correctCount = 0
    for (let i = 0; i < value.length; i++) {
      if (value[i] === textToType[i]) {
        correctCount++
      }
    }
    let accuracy = Math.round((correctCount / value.length) * 100)
    setLiveAccuracy(accuracy)
  }

  let calculateStats = () => {
    let minutes = (endTime - startTime) / 60000
    let charToType = userInput.length
    let wordsPerMinute = Math.round((charToType / 5) / minutes)

    let correctChar = 0
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === textToType[i]) {
        correctChar++
      }
    }
    let accuracy = Math.round((correctChar / userInput.length) * 100)

    return { wordsPerMinute, accuracy }
  }

  let handleRestart = () => {
    setUserInput('')
    setEndTime(null)
    setStartTime(null)
    const random = sentences[Math.floor(Math.random() * sentences.length)]
    setTextToType(random)
  }

  let handleKeyDown = (e) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 via-sky-300 to-pink-200 flex items-center justify-center px-4">
      <div className="relative z-10 flex items-center justify-center w-full">
        <div className="bg-white/50 border border-white/30 backdrop-saturation-200 max-w-xl w-full rounded-2xl p-6 space-y-4">
          <h1 className='text-2xl font-bold text-gray-800 text-center'>Typing Game</h1>
          <div className='flex flex-wrap gap-[1px] font-mono text-lg leading-relaxed whitespace-pre-wrap'>
            <TextDisplay textToType={textToType} userInput={userInput} />
          </div>
          <textarea
            value={userInput}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            autoFocus
            rows='5' placeholder='Start typing'
            className='w-full border border-gray-300 rounded-md p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none autofocus'>
          </textarea>

          <div className='w-full h-2 bg-gray-200 rounded-md relative'>
            <motion.div
              className='h-full'
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min((userInput.length / textToType.length) * 100, 100)}%`,
                scale: userInput.length === textToType.length ? [1, 1.1, 1] : 1,
                boxShadow:
                  userInput.length === textToType.length
                    ? '0 0 12px #3b82f6'
                    : 'none',
              }}
              transition={{
                duration: 0.3,
                ease: 'easeOut',
                scale: { duration: 0.4, ease: 'easeInOut' }
              }}
              style={{
                backgroundImage: 'linear-gradient(to right,  #3b82f6, #60a5fa)',
                borderRadius: '9999px'
              }}>

            </motion.div>
          </div>

          {startTime && userInput.length > 0 && userInput.length !== textToType.length && (
            <>  
            <p className='txt-sm text-gray-600 text-center'>Live WPM: {liveWPM}</p>
            <p className='txt-sm text-gray-600 text-center'>Live Accuracy: {liveAccuracy}%</p>
            </>
          )}

          {userInput.length === textToType.length && endTime && (
            <ResultBox stats={calculateStats()} />
          )}
          <div className='flex justify-center items-center '>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRestart}
              className='bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600'>Restart
            </motion.button>
          </div>
        </div>
      </div>
    </div >
  )
}

export default App
