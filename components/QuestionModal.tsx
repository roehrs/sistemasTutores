'use client'

import { useState } from 'react'
import { Question, Profile, Alternative } from '@/types/game'
import { getBullyingTypeName, getBullyingTypeIcon } from '@/utils/gameUtils'
import { BookOpen, GraduationCap } from 'lucide-react'

interface QuestionModalProps {
  question: Question
  onAnswer: (profile: Profile) => void
}

export default function QuestionModal({ question, onAnswer }: QuestionModalProps) {
  const [selectedAlternative, setSelectedAlternative] = useState<Alternative | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleSelectAlternative = (alternative: Alternative) => {
    setSelectedAlternative(alternative)
    setShowFeedback(true)
  }

  const handleContinue = () => {
    if (selectedAlternative) {
      onAnswer(selectedAlternative.perfil)
    }
  }

  const getBullyingTypeColor = (type: string) => {
    const colors = {
      fisico: 'bg-red-100 border-red-500 text-red-800',
      verbal: 'bg-orange-100 border-orange-500 text-orange-800',
      relacional: 'bg-purple-100 border-purple-500 text-purple-800',
      virtual: 'bg-blue-100 border-blue-500 text-blue-800',
      preconceito: 'bg-red-200 border-red-600 text-red-900',
    }
    return colors[type as keyof typeof colors] || 'bg-gray-100'
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border-4 border-purple-200">
        {/* Header com decoração escolar */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-blue-500 text-white border-b-4 border-purple-600 p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{getBullyingTypeIcon(question.tipoBullying)}</div>
            <div>
              <div className="text-xs opacity-90">Tipo de Bullying</div>
              <div className="text-lg font-bold">{getBullyingTypeName(question.tipoBullying)}</div>
            </div>
          </div>
          <div className="text-3xl">📚</div>
        </div>

        <div className="p-6">
          {/* Título da situação */}
          <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border-2 border-purple-200">
            <div className="flex items-start gap-3">
              <div className="text-4xl">💭</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <BookOpen size={24} className="text-purple-600" />
                  Situação
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {question.situacao}
                </p>
              </div>
            </div>
          </div>

          {!showFeedback ? (
            <div className="space-y-3">
              <div className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
                <GraduationCap size={18} />
                Escolha uma alternativa:
              </div>
              {question.alternativas.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() => handleSelectAlternative(alt)}
                  className="w-full text-left p-4 border-2 border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all transform hover:scale-[1.02] shadow-md hover:shadow-lg bg-white"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-purple-600 text-xl bg-purple-100 rounded-full w-8 h-8 flex items-center justify-center">
                      {alt.id.toUpperCase()}
                    </span>
                    <span className="text-gray-700 text-base flex-1">{alt.texto}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div
                className={`p-6 rounded-xl border-4 shadow-lg ${
                  selectedAlternative?.correta
                    ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-500'
                    : 'bg-gradient-to-br from-red-50 to-pink-50 border-red-500'
                }`}
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">
                    {selectedAlternative?.correta ? '✅' : '❌'}
                  </span>
                  <div>
                    <span className="font-bold text-xl block">
                      {selectedAlternative?.correta
                        ? 'Resposta Correta!'
                        : 'Resposta Incorreta'}
                    </span>
                    <span className="text-sm text-gray-600">
                      {selectedAlternative?.correta
                        ? 'Parabéns! Você escolheu a melhor ação.'
                        : 'Vamos aprender com essa situação.'}
                    </span>
                  </div>
                </div>
                
                <div className="bg-white/80 rounded-lg p-4 mt-4 border-2 border-gray-200">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-2xl">💡</span>
                    <strong className="text-gray-800">Explicação:</strong>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedAlternative?.explicacao}
                  </p>
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                <span>🎮</span>
                Continuar Jogo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
