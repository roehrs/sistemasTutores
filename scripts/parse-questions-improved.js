const fs = require('fs')
const path = require('path')

function parseQuestions() {
  const textPath = path.join(__dirname, '..', 'extracted-text.txt')
  const text = fs.readFileSync(textPath, 'utf-8')

  const questions = []
  
  // Dividir por cenários
  const scenarioRegex = /Cenário \d+[^\d]*/g
  const scenarios = text.match(scenarioRegex) || []
  
  scenarios.forEach((scenarioHeader, index) => {
    const startIndex = text.indexOf(scenarioHeader)
    const nextScenarioIndex = index < scenarios.length - 1 
      ? text.indexOf(scenarios[index + 1])
      : text.length
    
    const scenarioText = text.substring(startIndex, nextScenarioIndex)
    const lines = scenarioText.split('\n').map(l => l.trim()).filter(l => l && l.length > 2)
    
    // Determinar tipo de bullying
    let tipoBullying = 'verbal'
    if (scenarioText.includes('Preconceito') || scenarioText.includes('Discriminação') || scenarioText.includes('Racismo') || scenarioText.includes('Intolerância')) {
      tipoBullying = 'preconceito'
    } else if (scenarioText.includes('Físico') || scenarioText.includes('Material')) {
      tipoBullying = 'fisico'
    } else if (scenarioText.includes('Social') || scenarioText.includes('Relacional')) {
      tipoBullying = 'relacional'
    } else if (scenarioText.includes('Virtual') || scenarioText.includes('Cyber')) {
      tipoBullying = 'virtual'
    }
    
    // Encontrar situação (texto antes de "Alternativas:")
    const alternativasIndex = lines.findIndex(l => l.includes('Alternativas:'))
    if (alternativasIndex === -1) return
    
    // Buscar situação - pegar a linha mais longa antes de "Alternativas" que não seja título
    let situacao = ''
    for (let i = alternativasIndex - 1; i >= 0; i--) {
      const line = lines[i]
      if (line.length > 40 && 
          !line.includes('Cenário') && 
          !line.includes('Bullying') && 
          !line.includes('Pergunta') &&
          !line.includes('Foco')) {
        situacao = line
        break
      }
    }
    
    // Se não encontrou, tentar juntar linhas
    if (!situacao || situacao.length < 30) {
      const potentialLines = []
      for (let i = 0; i < alternativasIndex; i++) {
        const line = lines[i]
        if (line.length > 20 && 
            !line.includes('Cenário') && 
            !line.includes('Pergunta') &&
            !line.match(/^[A-Z][a-z]+ [a-z]+/)) {
          potentialLines.push(line)
        }
      }
      situacao = potentialLines.join(' ').substring(0, 300)
    }
    
    if (!situacao || situacao.length < 20) return
    
    // Extrair alternativas
    const alternativas = []
    const altLines = lines.slice(alternativasIndex + 1)
    
    for (let i = 0; i < altLines.length; i++) {
      const line = altLines[i]
      
      // Parar se encontrar "Perfil rastreado"
      if (line.includes('Perfil rastreado')) break
      
      // Detectar alternativa (A1, A2, etc)
      const altMatch = line.match(/^-?\s*A(\d+)\.\s*(.+)/)
      if (altMatch) {
        const altNum = parseInt(altMatch[1])
        let altText = altMatch[2]
        
        // Extrair perfil e explicação
        const perfilMatch = altText.match(/(IP|A|V|VA|E|VE|EA)\s*\*?\(Perfil:\s*([^)]+)\)\s*[—\-]\s*(.+)/)
        
        let perfil = 'espectador'
        let correta = false
        let explicacao = 'Explicação não disponível'
        let textoAlt = altText
        
        if (perfilMatch) {
          const perfilCode = perfilMatch[1]
          explicacao = perfilMatch[3].trim()
          
          // Mapear códigos
          const perfilMap = {
            'IP': 'interventor',
            'A': 'agressor',
            'V': 'vitima',
            'VA': 'vitima-agressora',
            'E': 'espectador',
            'VE': 'espectador',
            'EA': 'agressor'
          }
          
          perfil = perfilMap[perfilCode] || 'espectador'
          correta = perfilCode === 'IP'
          
          // Remover marcação do texto
          textoAlt = altText.substring(0, altText.indexOf(perfilMatch[0])).trim()
          if (!textoAlt) {
            textoAlt = altText.replace(/\*\(Perfil:[^)]+\)\s*[—\-]\s*/, '').trim()
          }
        } else {
          // Tentar extrair sem formatação completa
          const simplePerfilMatch = altText.match(/(IP|A|V|VA|E|VE|EA)\s*\*?\(Perfil:/)
          if (simplePerfilMatch) {
            const perfilCode = simplePerfilMatch[1]
            const perfilMap = {
              'IP': 'interventor',
              'A': 'agressor',
              'V': 'vitima',
              'VA': 'vitima-agressora',
              'E': 'espectador',
              'VE': 'espectador',
              'EA': 'agressor'
            }
            perfil = perfilMap[perfilCode] || 'espectador'
            correta = perfilCode === 'IP'
            textoAlt = altText.split('*')[0].split('(Perfil:')[0].trim()
          }
        }
        
        // Limpar texto da alternativa
        textoAlt = textoAlt.replace(/\.(IP|A|V|VA|E|VE|EA)$/, '').trim()
        
        // Buscar explicação nas próximas linhas se não encontrou
        if (explicacao === 'Explicação não disponível' && i + 1 < altLines.length) {
          const nextLine = altLines[i + 1]
          if (nextLine && !nextLine.match(/^-?\s*A\d+\./) && !nextLine.includes('Perfil rastreado')) {
            const explMatch = nextLine.match(/[—\-]\s*(.+)/)
            if (explMatch) {
              explicacao = explMatch[1].trim()
            }
          }
        }
        
        alternativas.push({
          id: String.fromCharCode(96 + altNum), // a, b, c, d
          texto: textoAlt || altText.substring(0, 100),
          perfil: perfil,
          correta: correta,
          explicacao: explicacao || 'Esta alternativa requer reflexão sobre a melhor forma de agir.'
        })
      }
    }
    
    // Só adicionar se tiver situação válida e pelo menos 2 alternativas
    if (situacao.length >= 20 && alternativas.length >= 2) {
      questions.push({
        id: questions.length + 1,
        situacao: situacao.trim(),
        tipoBullying: tipoBullying,
        alternativas: alternativas.slice(0, 4) // Garantir máximo de 4
      })
    }
  })

  // Salvar JSON
  const outputPath = path.join(__dirname, '..', 'data', 'bullying-questions.json')
  fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2), 'utf-8')
  
  console.log(`✅ ${questions.length} perguntas extraídas e salvas`)
  console.log('\nExemplo de perguntas:')
  questions.slice(0, 3).forEach((q, i) => {
    console.log(`\n${i + 1}. ${q.situacao.substring(0, 80)}...`)
    console.log(`   Tipo: ${q.tipoBullying}, Alternativas: ${q.alternativas.length}`)
    q.alternativas.forEach(alt => {
      console.log(`   - ${alt.id}: ${alt.texto.substring(0, 50)}... (${alt.perfil})`)
    })
  })
}

parseQuestions()


