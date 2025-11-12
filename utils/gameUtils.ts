import { Question, BoardCell, BullyingType } from '@/types/game'
import questionsData from '@/data/bullying-questions.json'

export function getRandomQuestion(usedQuestions: number[]): Question | null {
  const availableQuestions = questionsData.filter(
    (q) => !usedQuestions.includes(q.id)
  ) as Question[]

  if (availableQuestions.length === 0) {
    // Se todas as perguntas foram usadas, reseta
    return questionsData[Math.floor(Math.random() * questionsData.length)] as Question
  }

  const randomIndex = Math.floor(Math.random() * availableQuestions.length)
  return availableQuestions[randomIndex]
}

export function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1
}

export function generateBoardCells(): BoardCell[] {
  const cells: BoardCell[] = []
  const types: BullyingType[] = ['fisico', 'verbal', 'relacional', 'virtual', 'preconceito']
  
  // Distribuição: 10 físico, 10 verbal, 10 relacional, 10 virtual, 10 preconceito
  const distribution = [
    ...Array(10).fill('fisico'),
    ...Array(10).fill('verbal'),
    ...Array(10).fill('relacional'),
    ...Array(10).fill('virtual'),
    ...Array(10).fill('preconceito'),
  ]

  // Embaralhar
  for (let i = distribution.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [distribution[i], distribution[j]] = [distribution[j], distribution[i]]
  }

  // Criar tabuleiro em linha única (jornada de crescimento)
  // Começa à esquerda e termina à direita
  const startX = 100
  const startY = 400
  const cellSize = 80 // Casas maiores
  const spacing = 90 // Espaçamento maior entre casas
  
  // Criar 50 casas em linha horizontal com algumas curvas suaves
  for (let i = 0; i < 50; i++) {
    // Adicionar pequenas variações verticais para criar um caminho mais interessante
    const verticalOffset = Math.sin(i * 0.15) * 40 // Curva suave
    const x = startX + (i * spacing)
    const y = startY + verticalOffset
    
    cells.push({
      number: i + 1,
      type: distribution[i] as BullyingType,
      x,
      y,
    })
  }

  return cells
}

export function getBullyingTypeColor(type: BullyingType): string {
  const colors = {
    fisico: '#EF4444', // red-500
    verbal: '#F59E0B', // orange-500
    relacional: '#8B5CF6', // purple-500
    virtual: '#3B82F6', // blue-500
    preconceito: '#DC2626', // red-600 (mais escuro para diferenciar)
  }
  return colors[type]
}

export function getBullyingTypeName(type: BullyingType): string {
  const names = {
    fisico: 'Físico e Material',
    verbal: 'Verbal e Psicológico',
    relacional: 'Social/Relacional',
    virtual: 'Virtual',
    preconceito: 'Preconceito e Discriminação',
  }
  return names[type]
}

export function getBullyingTypeIcon(type: BullyingType): string {
  const icons = {
    fisico: '👊',
    verbal: '💬',
    relacional: '👥',
    virtual: '💻',
    preconceito: '🚫',
  }
  return icons[type]
}
