'use client'

import { useState } from 'react'
import GameBoard from '@/components/GameBoard'
import GameStart from '@/components/GameStart'
import GameReport from '@/components/GameReport'
import { GameState, ProfileCount } from '@/types/game'

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('start')
  const [playerName, setPlayerName] = useState('')
  const [currentPosition, setCurrentPosition] = useState(0)
  const [profileCounts, setProfileCounts] = useState<ProfileCount>({
    agressor: 0,
    vitima: 0,
    'vitima-agressora': 0,
    espectador: 0,
    interventor: 0,
  })
  const [usedQuestions, setUsedQuestions] = useState<number[]>([])

  const handleStartGame = (name: string) => {
    setPlayerName(name)
    setGameState('playing')
    setCurrentPosition(0)
    setProfileCounts({
      agressor: 0,
      vitima: 0,
      'vitima-agressora': 0,
      espectador: 0,
      interventor: 0,
    })
    setUsedQuestions([])
  }

  const handleFinishGame = () => {
    setGameState('report')
  }

  const handleRestart = () => {
    setGameState('start')
    setPlayerName('')
    setCurrentPosition(0)
    setProfileCounts({
      agressor: 0,
      vitima: 0,
      'vitima-agressora': 0,
      espectador: 0,
      interventor: 0,
    })
    setUsedQuestions([])
  }

  const handleProfileChoice = (profile: keyof ProfileCount) => {
    setProfileCounts(prev => ({
      ...prev,
      [profile]: prev[profile] + 1,
    }))
  }

  const handlePositionChange = (newPosition: number) => {
    setCurrentPosition(newPosition)
    if (newPosition >= 50) {
      handleFinishGame()
    }
  }

  if (gameState === 'start') {
    return <GameStart onStart={handleStartGame} />
  }

  if (gameState === 'report') {
    return (
      <GameReport
        playerName={playerName}
        profileCounts={profileCounts}
        onRestart={handleRestart}
      />
    )
  }

  return (
    <GameBoard
      currentPosition={currentPosition}
      onPositionChange={handlePositionChange}
      onProfileChoice={handleProfileChoice}
      usedQuestions={usedQuestions}
      onQuestionUsed={(questionId) => setUsedQuestions([...usedQuestions, questionId])}
    />
  )
}


