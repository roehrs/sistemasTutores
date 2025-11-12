export type GameState = 'start' | 'playing' | 'report'

export type BullyingType = 'fisico' | 'verbal' | 'relacional' | 'virtual' | 'preconceito'

export type Profile = 'agressor' | 'vitima' | 'vitima-agressora' | 'espectador' | 'interventor'

export interface ProfileCount {
  agressor: number
  vitima: number
  'vitima-agressora': number
  espectador: number
  interventor: number
}

export interface Alternative {
  id: string
  texto: string
  perfil: Profile
  correta: boolean
  explicacao: string
}

export interface Question {
  id: number
  situacao: string
  tipoBullying: BullyingType
  alternativas: Alternative[]
}

export interface BoardCell {
  number: number
  type: BullyingType
  x: number
  y: number
}


