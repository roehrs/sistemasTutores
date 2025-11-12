const fs = require('fs')
const path = require('path')

function parseQuestions() {
  const textPath = path.join(__dirname, '..', 'extracted-text.txt')
  const text = fs.readFileSync(textPath, 'utf-8')

  const questions = []
  const scenarios = text.split(/Cenário \d+/).filter(s => s.trim())

  scenarios.forEach((scenario, index) => {
    const lines = scenario.split('\n').map(l => l.trim()).filter(l => l)
    
    // Extrair tipo de bullying do título
    let tipoBullying = 'verbal'
    if (scenario.includes('Físico') || scenario.includes('Material')) {
      tipoBullying = 'fisico'
    } else if (scenario.includes('Social') || scenario.includes('Relacional')) {
      tipoBullying = 'relacional'
    } else if (scenario.includes('Virtual') || scenario.includes('Cyber')) {
      tipoBullying = 'virtual'
    }

    // Encontrar a situação (texto antes de "Alternativas:")
    const alternativasIndex = lines.findIndex(l => l.includes('Alternativas:'))
    if (alternativasIndex === -1) return

    let situacao = ''
    for (let i = 0; i < alternativasIndex; i++) {
      const line = lines[i]
      // Pular linhas vazias, títulos e "Pergunta"
      if (line && !line.includes('Pergunta') && !line.includes('Bullying') && line.length > 20) {
        situacao = line
        break
      }
    }

    // Se não encontrou, pegar a primeira linha longa
    if (!situacao) {
      situacao = lines.find(l => l.length > 30 && !l.includes('Alternativas')) || ''
    }

    // Extrair alternativas
    const alternativas = []
    let currentAlt = null

    for (let i = alternativasIndex + 1; i < lines.length; i++) {
      const line = lines[i]
      
      // Verificar se é perfil rastreado (fim das alternativas)
      if (line.includes('Perfil rastreado')) break

      // Detectar início de alternativa (A1, A2, etc)
      const altMatch = line.match(/^-?\s*A(\d+)\.\s*(.+)/)
      if (altMatch) {
        if (currentAlt) {
          alternativas.push(currentAlt)
        }
        
        const altText = altMatch[2]
        // Extrair perfil e explicação
        const perfilMatch = altText.match(/(IP|A|V|VA|E|VE|EA)\s*\*?\(Perfil:\s*([^)]+)\)\s*—\s*(.+)/)
        
        if (perfilMatch) {
          const perfilCode = perfilMatch[1]
          const perfilName = perfilMatch[2]
          const explicacao = perfilMatch[3]
          const textoAlt = altText.split(perfilMatch[0])[0].trim() || altText.split('*')[0].trim()

          // Mapear códigos para perfis
          const perfilMap = {
            'IP': 'interventor',
            'A': 'agressor',
            'V': 'vitima',
            'VA': 'vitima-agressora',
            'E': 'espectador',
            'VE': 'espectador',
            'EA': 'agressor'
          }

          currentAlt = {
            id: String.fromCharCode(96 + parseInt(altMatch[1])), // a, b, c, d
            texto: textoAlt || altText.split('*')[0].trim(),
            perfil: perfilMap[perfilCode] || 'espectador',
            correta: perfilCode === 'IP', // IP é sempre correto
            explicacao: explicacao.trim()
          }
        } else {
          // Formato alternativo sem marcação clara
          const textoAlt = altText.split('*')[0].trim()
          currentAlt = {
            id: String.fromCharCode(96 + parseInt(altMatch[1])),
            texto: textoAlt,
            perfil: 'espectador',
            correta: false,
            explicacao: 'Explicação não disponível'
          }
        }
      } else if (currentAlt && line && !line.includes('Perfil')) {
        // Continuar explicação na próxima linha
        currentAlt.explicacao += ' ' + line
      }
    }

    if (currentAlt) {
      alternativas.push(currentAlt)
    }

    // Só adicionar se tiver situação e alternativas
    if (situacao && alternativas.length >= 2) {
      questions.push({
        id: index + 1,
        situacao: situacao.trim(),
        tipoBullying: tipoBullying,
        alternativas: alternativas
      })
    }
  })

  // Salvar JSON
  const outputPath = path.join(__dirname, '..', 'data', 'bullying-questions.json')
  fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2), 'utf-8')
  
  console.log(`✅ ${questions.length} perguntas extraídas e salvas em ${outputPath}`)
  console.log('\nPrimeiras 3 perguntas:')
  questions.slice(0, 3).forEach((q, i) => {
    console.log(`\n${i + 1}. ${q.situacao.substring(0, 60)}...`)
    console.log(`   Tipo: ${q.tipoBullying}, Alternativas: ${q.alternativas.length}`)
  })
}

parseQuestions()


