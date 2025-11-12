'use client'

import { useEffect, useState } from 'react'
import { ProfileCount } from '@/types/game'
import { BookOpen } from 'lucide-react'

interface GameReportProps {
  playerName: string
  profileCounts: ProfileCount
  onRestart: () => void
}

interface MLDiagnosis {
  perfilDominante: string
  analise: string
  dicas: string[]
  recomendacoes: string[]
}

const PROFILE_NAMES = {
  agressor: 'Agressor',
  vitima: 'Vítima',
  'vitima-agressora': 'Vítima-Agressora',
  espectador: 'Espectador',
  interventor: 'Interventor Positivo',
}

export default function GameReport({ playerName, profileCounts, onRestart }: GameReportProps) {
  const [mlDiagnosis, setMlDiagnosis] = useState<MLDiagnosis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(true)

  useEffect(() => {
    // Simular análise de ML (em produção, chamaria uma API real)
    setTimeout(() => {
      const diagnosis = generateMLDiagnosis(profileCounts)
      setMlDiagnosis(diagnosis)
      setIsAnalyzing(false)
    }, 2000)
  }, [profileCounts])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎓 Diagnóstico Educativo
          </h1>
          <p className="text-gray-600 text-lg">
            Parabéns, <span className="font-semibold text-purple-600">{playerName}</span>! Você completou o jogo!
          </p>
        </div>

        {isAnalyzing ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-700">Analisando suas respostas...</p>
            <p className="text-gray-500 mt-2">Gerando diagnóstico educativo</p>
          </div>
        ) : (
          mlDiagnosis && (
            <div className="space-y-6">
              {/* Diagnóstico ML */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <BookOpen className="text-purple-600 mr-2" size={24} />
                  <h3 className="text-2xl font-semibold">Seu Diagnóstico</h3>
                </div>

                <div className="bg-purple-50 rounded-lg p-6 mb-6">
                  <p className="text-gray-700 leading-relaxed text-lg">{mlDiagnosis.analise}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-green-700 flex items-center">
                      <span className="mr-2">💡</span>
                      Dicas de Convivência Saudável
                    </h4>
                    <ul className="space-y-3">
                      {mlDiagnosis.dicas.map((dica, index) => (
                        <li key={index} className="flex items-start bg-green-50 p-3 rounded-lg">
                          <span className="mr-2 text-green-600 font-bold">✓</span>
                          <span className="text-gray-700">{dica}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-blue-700 flex items-center">
                      <span className="mr-2">📚</span>
                      Recomendações
                    </h4>
                    <ul className="space-y-3">
                      {mlDiagnosis.recomendacoes.map((rec, index) => (
                        <li key={index} className="flex items-start bg-blue-50 p-3 rounded-lg">
                          <span className="mr-2 text-blue-600 font-bold">→</span>
                          <span className="text-gray-700">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Mensagem Final */}
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 text-center">
                <p className="text-lg text-gray-700 mb-4">
                  Continue praticando a empatia, o respeito e a inclusão em seu dia a dia!
                </p>
                <p className="text-gray-600">
                  Lembre-se: pequenas ações fazem grande diferença na construção de um ambiente escolar mais saudável e acolhedor.
                </p>
              </div>

              {/* Botão de Reiniciar */}
              <div className="text-center">
                <button
                  onClick={onRestart}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 text-lg shadow-lg"
                >
                  Jogar Novamente 🎮
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

function generateMLDiagnosis(profileCounts: ProfileCount): MLDiagnosis {
  const total = Object.values(profileCounts).reduce((a, b) => a + b, 0)
  const percentages = {
    agressor: (profileCounts.agressor / total) * 100,
    vitima: (profileCounts.vitima / total) * 100,
    'vitima-agressora': (profileCounts['vitima-agressora'] / total) * 100,
    espectador: (profileCounts.espectador / total) * 100,
    interventor: (profileCounts.interventor / total) * 100,
  }

  // Determinar perfil dominante
  const entries = Object.entries(percentages)
  const maxEntry = entries.reduce((max, current) =>
    current[1] > max[1] ? current : max
  )
  const perfilDominante = maxEntry[0]

  // Gerar análise baseada no perfil dominante
  let analise = ''
  let dicas: string[] = []
  let recomendacoes: string[] = []

  if (perfilDominante === 'interventor') {
    analise = `Parabéns! Você demonstrou um perfil predominantemente de Interventor Positivo (${maxEntry[1].toFixed(1)}% das escolhas). Isso indica que você tem uma forte tendência a intervir de forma positiva em situações de bullying, buscando ajudar vítimas e resolver conflitos de maneira construtiva. Você mostra empatia, coragem e responsabilidade social.`
    dicas = [
      'Continue sendo um exemplo positivo para seus colegas',
      'Mantenha sua postura de inclusão e respeito',
      'Compartilhe suas estratégias de intervenção com outros alunos',
      'Sempre busque ajuda de adultos quando necessário',
    ]
    recomendacoes = [
      'Considere participar de programas de mediação de conflitos',
      'Seja um mentor para alunos mais novos',
      'Continue desenvolvendo habilidades de comunicação não-violenta',
    ]
  } else if (perfilDominante === 'espectador') {
    analise = `Seu perfil predominante é de Espectador (${maxEntry[1].toFixed(1)}% das escolhas). Isso significa que você tende a observar situações de bullying sem intervir ativamente. Embora não seja você quem pratica o bullying, a falta de intervenção pode permitir que ele continue. É importante aprender formas seguras de intervir e apoiar vítimas.`
    dicas = [
      'Aprenda formas seguras de intervir em situações de bullying',
      'Busque ajuda de adultos quando presenciar bullying',
      'Mostre apoio às vítimas, mesmo que seja apenas com um gesto amigável',
      'Não tenha medo de ser diferente - fazer a coisa certa é mais importante',
    ]
    recomendacoes = [
      'Participe de workshops sobre prevenção de bullying',
      'Pratique cenários de intervenção segura',
      'Desenvolva confiança para agir quando necessário',
    ]
  } else if (perfilDominante === 'agressor') {
    analise = `Seu perfil predominante é de Agressor (${maxEntry[1].toFixed(1)}% das escolhas). Isso indica uma tendência a escolher comportamentos agressivos ou que perpetuam o bullying. É importante refletir sobre como suas ações podem afetar outros e buscar formas mais positivas de interação. Lembre-se: todos podem mudar e aprender formas melhores de se relacionar.`
    dicas = [
      'Reflita sobre como suas ações afetam os outros',
      'Pratique empatia - coloque-se no lugar da outra pessoa',
      'Busque ajuda de adultos para entender e mudar comportamentos',
      'Aprenda formas positivas de resolver conflitos',
    ]
    recomendacoes = [
      'Considere conversar com um orientador ou psicólogo escolar',
      'Participe de programas de desenvolvimento socioemocional',
      'Pratique técnicas de controle de impulsos e resolução de conflitos',
    ]
  } else if (perfilDominante === 'vitima') {
    analise = `Seu perfil predominante é de Vítima (${maxEntry[1].toFixed(1)}% das escolhas). Isso pode indicar que você se identifica com situações de vulnerabilidade ou que já passou por experiências similares. É importante saber que você não está sozinho e que há formas de buscar ajuda e proteção. Todos merecem respeito e segurança.`
    dicas = [
      'Converse com adultos de confiança sobre suas experiências',
      'Saiba que você não tem culpa pelo bullying que sofre',
      'Procure grupos de apoio e amigos que te respeitem',
      'Desenvolva sua autoestima e autoconfiança',
    ]
    recomendacoes = [
      'Busque apoio psicológico se necessário',
      'Participe de atividades que fortaleçam sua autoestima',
      'Aprenda técnicas de assertividade e autodefesa emocional',
    ]
  } else {
    // vitima-agressora
    analise = `Seu perfil predominante é de Vítima-Agressora (${maxEntry[1].toFixed(1)}% das escolhas). Isso indica que você pode ter vivenciado situações onde sofreu bullying e também praticou. Este é um ciclo que pode ser quebrado com apoio e aprendizado de formas mais saudáveis de lidar com conflitos e emoções.`
    dicas = [
      'Reconheça o ciclo de violência e busque quebrá-lo',
      'Aprenda formas não-violentas de expressar suas emoções',
      'Busque ajuda profissional para lidar com traumas passados',
      'Pratique empatia e compreensão com os outros',
    ]
    recomendacoes = [
      'Considere terapia ou apoio psicológico',
      'Participe de programas de mediação de conflitos',
      'Desenvolva habilidades de regulação emocional',
    ]
  }

  return {
    perfilDominante: PROFILE_NAMES[perfilDominante as keyof typeof PROFILE_NAMES],
    analise,
    dicas,
    recomendacoes,
  }
}
