'use client'

import { useState } from 'react'

interface GameStartProps {
  onStart: (name: string) => void
}

export default function GameStart({ onStart }: GameStartProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onStart(name.trim())
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            🎮 Jogo Educativo
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-purple-600 mb-2">
            Bullying Escolar
          </h2>
          <p className="text-gray-600 text-lg">
            Um jogo para aprender sobre convivência saudável
          </p>
        </div>

        <div className="bg-purple-50 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            📋 Como Jogar:
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="mr-2">🎲</span>
              <span>Role o dado para avançar no tabuleiro</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">❓</span>
              <span>Responda situações sobre bullying</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">💡</span>
              <span>Receba feedback sobre suas escolhas</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">📊</span>
              <span>Ao final, veja seu relatório educativo</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="playerName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Digite seu nome:
            </label>
            <input
              type="text"
              id="playerName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg text-gray-900 bg-white"
              placeholder="Seu nome aqui..."
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 text-lg shadow-lg"
          >
            Começar Jogo 🚀
          </button>
        </form>
      </div>
    </div>
  )
}

