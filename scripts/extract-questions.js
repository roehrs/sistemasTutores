const mammoth = require('mammoth')
const fs = require('fs')
const path = require('path')

async function extractQuestions() {
  try {
    const docxPath = path.join(__dirname, '..', 'banco_reorganizado.docx')
    const result = await mammoth.extractRawText({ path: docxPath })
    const text = result.value

    // Salvar texto extraído para análise
    fs.writeFileSync(
      path.join(__dirname, '..', 'extracted-text.txt'),
      text,
      'utf-8'
    )

    console.log('Texto extraído com sucesso! Verifique extracted-text.txt')
    console.log('\nPrimeiras 500 caracteres:')
    console.log(text.substring(0, 500))
  } catch (error) {
    console.error('Erro ao extrair texto:', error.message)
  }
}

extractQuestions()


