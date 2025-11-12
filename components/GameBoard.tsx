'use client'

import { useState, useEffect, useRef } from 'react'
import { Question, Profile } from '@/types/game'
import { getRandomQuestion, rollDice, generateBoardCells, getBullyingTypeColor, getBullyingTypeName, getBullyingTypeIcon } from '@/utils/gameUtils'
import QuestionModal from './QuestionModal'
import { BoardCell } from '@/types/game'
import { BookOpen, Eye, EyeOff } from 'lucide-react'

interface GameBoardProps {
  currentPosition: number
  onPositionChange: (position: number) => void
  onProfileChoice: (profile: Profile) => void
  usedQuestions: number[]
  onQuestionUsed: (questionId: number) => void
}

export default function GameBoard({
  currentPosition,
  onPositionChange,
  onProfileChoice,
  usedQuestions,
  onQuestionUsed,
}: GameBoardProps) {
  const [diceValue, setDiceValue] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [showQuestion, setShowQuestion] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [boardCells, setBoardCells] = useState<BoardCell[]>([])
  const [showLegend, setShowLegend] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    setBoardCells(generateBoardCells())
  }, [])

  const handleRollDice = () => {
    if (isRolling || showQuestion) return

    setIsRolling(true)
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1)
    }, 100)

    setTimeout(() => {
      clearInterval(rollInterval)
      const finalValue = rollDice()
      setDiceValue(finalValue)
      setIsRolling(false)

      const newPosition = Math.min(currentPosition + finalValue, 50)
      onPositionChange(newPosition)

      // Mostrar pergunta quando chegar em uma nova casa
      if (newPosition !== currentPosition && newPosition < 50) {
        const question = getRandomQuestion(usedQuestions)
        if (question) {
          setCurrentQuestion(question)
          setShowQuestion(true)
          onQuestionUsed(question.id)
        }
      }
    }, 1000)
  }

  const handleQuestionAnswer = (profile: Profile) => {
    onProfileChoice(profile)
    setShowQuestion(false)
    setCurrentQuestion(null)
  }

  const getPlayerPosition = () => {
    if (currentPosition === 0) {
      // Posição inicial (casa 1)
      const firstCell = boardCells[0]
      return firstCell ? { x: firstCell.x + 40, y: firstCell.y + 40 } : { x: 100, y: 400 }
    }
    const cell = boardCells[currentPosition - 1]
    return cell ? { x: cell.x + 40, y: cell.y + 40 } : { x: 100, y: 400 }
  }

  const playerPos = getPlayerPosition()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 relative overflow-hidden">
      {/* Efeitos de fundo decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl opacity-10">📚</div>
        <div className="absolute top-32 right-20 text-5xl opacity-10">✏️</div>
        <div className="absolute bottom-20 left-32 text-5xl opacity-10">🎒</div>
        <div className="absolute bottom-40 right-10 text-6xl opacity-10">🏫</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 mb-4 border-2 border-purple-200">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span className="text-3xl">🎓</span>
                Jogo do Bullying Escolar
              </h1>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <span>📍</span>
                Casa {currentPosition} de 50
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Progresso</div>
              <div className="w-48 bg-gray-200 rounded-full h-4 shadow-inner">
                <div
                  className="bg-gradient-to-r from-purple-600 via-blue-500 to-green-500 h-4 rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${(currentPosition / 50) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Tabuleiro */}
          <div className="lg:col-span-2 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-2xl p-6 border-4 border-amber-200 relative">
            {/* Decoração escolar no fundo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
              <div className="absolute top-5 left-5 text-4xl">📖</div>
              <div className="absolute top-5 right-5 text-4xl">✏️</div>
              <div className="absolute bottom-5 left-5 text-4xl">🎒</div>
              <div className="absolute bottom-5 right-5 text-4xl">📝</div>
            </div>

            <div className="relative bg-white rounded-lg p-4 shadow-inner overflow-x-auto">
              <svg
                ref={svgRef}
                viewBox="0 0 5000 1000"
                className="w-full h-auto min-w-[5000px]"
                preserveAspectRatio="none"
              >
                {/* Fundo do tabuleiro com textura */}
                <defs>
                  <pattern id="boardTexture" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <rect width="40" height="40" fill="#fef3c7" opacity="0.3"/>
                    <circle cx="20" cy="20" r="2" fill="#fbbf24" opacity="0.2"/>
                  </pattern>
                  <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <rect width="5000" height="1000" fill="url(#boardTexture)" rx="10"/>

                {/* Caminho do tabuleiro */}
                {boardCells.length > 0 && (
                  <g>
                    {boardCells.map((cell, index) => {
                      if (index === 0) return null
                      const prevCell = boardCells[index - 1]
                      return (
                        <line
                          key={`line-${index}`}
                        x1={prevCell.x + 40}
                        y1={prevCell.y + 40}
                        x2={cell.x + 40}
                        y2={cell.y + 40}
                          stroke="url(#pathGradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                      )
                    })}
                  </g>
                )}

                {/* Casas do tabuleiro */}
                {boardCells.map((cell) => {
                  const isCurrent = cell.number === currentPosition
                  const color = getBullyingTypeColor(cell.type)
                  const icon = getBullyingTypeIcon(cell.type)
                  
                  return (
                    <g key={cell.number}>
                      {/* Sombra da casa */}
                      <rect
                        x={cell.x + 4}
                        y={cell.y + 4}
                        width="80"
                        height="80"
                        fill="#000"
                        opacity="0.15"
                        rx="12"
                      />
                      {/* Casa colorida */}
                      <rect
                        x={cell.x}
                        y={cell.y}
                        width="80"
                        height="80"
                        fill={color}
                        stroke={isCurrent ? '#000' : '#fff'}
                        strokeWidth={isCurrent ? 5 : 3}
                        rx="12"
                        className={isCurrent ? 'animate-pulse' : ''}
                        style={{ filter: isCurrent ? 'drop-shadow(0 0 12px rgba(0,0,0,0.4))' : '' }}
                      />
                      {/* Ícone do tipo de bullying */}
                      <text
                        x={cell.x + 40}
                        y={cell.y + 50}
                        textAnchor="middle"
                        fontSize="32"
                      >
                        {icon}
                      </text>
                      {/* Número da casa */}
                      <text
                        x={cell.x + 40}
                        y={cell.y + 75}
                        textAnchor="middle"
                        fill="white"
                        fontSize="16"
                        fontWeight="bold"
                        stroke="#000"
                        strokeWidth="2.5"
                        paintOrder="stroke"
                      >
                        {cell.number}
                      </text>
                    </g>
                  )
                })}

                {/* Marcador de início */}
                {boardCells.length > 0 && (
                  <g>
                    <circle
                      cx={boardCells[0].x + 40}
                      cy={boardCells[0].y - 50}
                      r="35"
                      fill="#10b981"
                      stroke="#000"
                      strokeWidth="4"
                    />
                    <text
                      x={boardCells[0].x + 40}
                      y={boardCells[0].y - 40}
                      textAnchor="middle"
                      fontSize="28"
                    >
                      🎯
                    </text>
                    <text
                      x={boardCells[0].x + 40}
                      y={boardCells[0].y - 80}
                      textAnchor="middle"
                      fill="#10b981"
                      fontSize="18"
                      fontWeight="bold"
                      stroke="#000"
                      strokeWidth="2"
                    >
                      INÍCIO
                    </text>
                  </g>
                )}

                {/* Marcador de fim */}
                {boardCells.length > 0 && boardCells[49] && (
                  <g>
                    <circle
                      cx={boardCells[49].x + 40}
                      cy={boardCells[49].y - 50}
                      r="35"
                      fill="#ef4444"
                      stroke="#000"
                      strokeWidth="4"
                    />
                    <text
                      x={boardCells[49].x + 40}
                      y={boardCells[49].y - 40}
                      textAnchor="middle"
                      fontSize="28"
                    >
                      🏆
                    </text>
                    <text
                      x={boardCells[49].x + 40}
                      y={boardCells[49].y - 80}
                      textAnchor="middle"
                      fill="#ef4444"
                      fontSize="18"
                      fontWeight="bold"
                      stroke="#000"
                      strokeWidth="2"
                    >
                      FIM
                    </text>
                  </g>
                )}

                {/* Peão do jogador */}
                {currentPosition >= 0 && (
                  <g>
                    <circle
                      cx={playerPos.x}
                      cy={playerPos.y - 50}
                      r="30"
                      fill="#FFD700"
                      stroke="#000"
                      strokeWidth="4"
                      style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.4))' }}
                    />
                    <circle
                      cx={playerPos.x}
                      cy={playerPos.y - 50}
                      r="22"
                      fill="#FFA500"
                    />
                    <text
                      x={playerPos.x}
                      y={playerPos.y - 45}
                      textAnchor="middle"
                      fontSize="32"
                    >
                      🎓
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Legenda com botão melhorado */}
            <div className="mt-4">
              <button
                onClick={() => setShowLegend(!showLegend)}
                className="mb-2 w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                {showLegend ? (
                  <>
                    <EyeOff size={18} />
                    Ocultar Legenda
                  </>
                ) : (
                  <>
                    <Eye size={18} />
                    Mostrar Legenda
                  </>
                )}
              </button>
              {showLegend && (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm animate-fadeIn">
                  <div className="flex items-center bg-white rounded-lg p-3 shadow-md border-2 border-red-200">
                    <div className="text-2xl mr-2">👊</div>
                    <div>
                      <div className="w-5 h-5 bg-red-500 rounded inline-block mr-2 border-2 border-white"></div>
                      <span className="font-medium text-gray-800 text-xs">Físico e Material</span>
                    </div>
                  </div>
                  <div className="flex items-center bg-white rounded-lg p-3 shadow-md border-2 border-orange-200">
                    <div className="text-2xl mr-2">💬</div>
                    <div>
                      <div className="w-5 h-5 bg-orange-500 rounded inline-block mr-2 border-2 border-white"></div>
                      <span className="font-medium text-gray-800 text-xs">Verbal e Psicológico</span>
                    </div>
                  </div>
                  <div className="flex items-center bg-white rounded-lg p-3 shadow-md border-2 border-purple-200">
                    <div className="text-2xl mr-2">👥</div>
                    <div>
                      <div className="w-5 h-5 bg-purple-500 rounded inline-block mr-2 border-2 border-white"></div>
                      <span className="font-medium text-gray-800 text-xs">Social/Relacional</span>
                    </div>
                  </div>
                  <div className="flex items-center bg-white rounded-lg p-3 shadow-md border-2 border-blue-200">
                    <div className="text-2xl mr-2">💻</div>
                    <div>
                      <div className="w-5 h-5 bg-blue-500 rounded inline-block mr-2 border-2 border-white"></div>
                      <span className="font-medium text-gray-800 text-xs">Virtual</span>
                    </div>
                  </div>
                  <div className="flex items-center bg-white rounded-lg p-3 shadow-md border-2 border-red-300">
                    <div className="text-2xl mr-2">🚫</div>
                    <div>
                      <div className="w-5 h-5 bg-red-600 rounded inline-block mr-2 border-2 border-white"></div>
                      <span className="font-medium text-gray-800 text-xs">Preconceito e Discriminação</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Painel de controle */}
          <div className="space-y-4">
            {/* Dado */}
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 text-center border-4 border-purple-200">
              <h3 className="text-lg font-semibold mb-4 flex items-center justify-center gap-2 text-gray-800">
                <span className="text-2xl">🎲</span>
                Dado
              </h3>
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-6 mb-4 border-2 border-purple-300 shadow-inner">
                {diceValue !== null ? (
                  <div className="text-7xl font-bold text-purple-700 animate-bounce">{diceValue}</div>
                ) : (
                  <div className="text-7xl font-bold text-gray-300">?</div>
                )}
              </div>
              <button
                onClick={handleRollDice}
                disabled={isRolling || showQuestion || currentPosition >= 50}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transform hover:scale-105 flex items-center justify-center gap-2"
              >
                {isRolling ? (
                  <>
                    <span className="animate-spin">🎲</span>
                    Rolando...
                  </>
                ) : currentPosition >= 50 ? (
                  <>
                    <span>🏁</span>
                    Jogo Finalizado
                  </>
                ) : (
                  <>
                    <span>🎲</span>
                    Rolar Dado
                  </>
                )}
              </button>
            </div>

            {/* Informações da casa atual */}
            {currentPosition > 0 && boardCells.length > 0 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border-2 border-blue-200">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="text-xl">📍</span>
                  Casa Atual
                </h3>
                <div className="space-y-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700 flex items-center gap-1">
                      <span>🔢</span>
                      Número:
                    </span>
                    <span className="font-bold text-purple-600 text-lg">{currentPosition}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700 flex items-center gap-1">
                      <span>{getBullyingTypeIcon(boardCells[currentPosition - 1].type)}</span>
                      Tipo:
                    </span>
                    <span 
                      className="px-3 py-1 rounded-full text-sm font-semibold text-white shadow-md"
                      style={{ backgroundColor: getBullyingTypeColor(boardCells[currentPosition - 1].type) }}
                    >
                      {getBullyingTypeName(boardCells[currentPosition - 1].type)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Pergunta */}
      {showQuestion && currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          onAnswer={handleQuestionAnswer}
        />
      )}
    </div>
  )
}
