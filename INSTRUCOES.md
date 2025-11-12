# 📚 Instruções de Instalação e Uso

## 🚀 Instalação Rápida

1. **Instale as dependências** (já feito):
```bash
npm install
```

2. **Execute o projeto**:
```bash
npm run dev
```

3. **Acesse no navegador**:
```
http://localhost:3000
```

## 🎮 Como Jogar

### Passo a Passo

1. **Tela Inicial**
   - Digite seu nome
   - Clique em "Começar Jogo"

2. **Durante o Jogo**
   - Role o dado clicando no botão "Rolar Dado"
   - Aguarde a animação do dado
   - Seu peão avançará automaticamente
   - Quando parar em uma casa, uma pergunta aparecerá

3. **Respondendo Perguntas**
   - Leia a situação apresentada
   - Escolha uma das alternativas
   - Leia o feedback explicativo
   - Clique em "Continuar Jogo"

4. **Final do Jogo**
   - Ao chegar na casa 50, o relatório será gerado
   - Veja suas estatísticas e diagnóstico educativo
   - Analise os gráficos e recomendações

## 📊 Entendendo os Resultados

### Perfis Identificados

- **Interventor Positivo** 🟢: Você tende a intervir de forma construtiva
- **Espectador** 🟣: Você observa mas não intervém ativamente
- **Agressor** 🔴: Você tende a escolher comportamentos agressivos
- **Vítima** 🔵: Você se identifica com situações de vulnerabilidade
- **Vítima-Agressora** 🟠: Você alterna entre sofrer e praticar bullying

### Tipos de Bullying

- **Físico** (Vermelho): Agressões físicas, empurrões
- **Verbal** (Laranja): Apelidos, xingamentos, piadas ofensivas
- **Relacional/Social** (Roxo): Exclusão, isolamento social
- **Virtual** (Azul): Cyberbullying, mensagens ofensivas online

## 🔧 Desenvolvimento

### Estrutura de Arquivos

- `app/` - Páginas e rotas do Next.js
- `components/` - Componentes React reutilizáveis
- `data/` - Banco de perguntas (JSON)
- `types/` - Definições TypeScript
- `utils/` - Funções auxiliares

### Adicionar Novas Perguntas

Edite o arquivo `data/bullying-questions.json` seguindo o formato:

```json
{
  "id": 16,
  "situacao": "Sua situação aqui...",
  "tipoBullying": "fisico|verbal|relacional|virtual",
  "alternativas": [
    {
      "id": "a",
      "texto": "Alternativa 1",
      "perfil": "interventor",
      "correta": true,
      "explicacao": "Explicação detalhada..."
    }
  ]
}
```

## 🌐 Deploy

### Vercel (Recomendado - Gratuito)

1. Faça push do código para GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Conecte seu repositório
4. Deploy automático!

### Variáveis de Ambiente (Opcional)

Se quiser usar Supabase no futuro, crie um arquivo `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=sua_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave
```

## 📝 Notas Importantes

- O jogo funciona completamente offline (sem necessidade de Supabase)
- Todas as perguntas estão no arquivo JSON local
- O diagnóstico de ML é simulado (pode ser conectado a uma API real)
- O jogo é responsivo e funciona em mobile

## 🐛 Solução de Problemas

### Erro ao importar JSON
- Certifique-se de que o arquivo `bullying-questions.json` existe em `data/`
- Verifique se o JSON está bem formatado

### Erro de tipos TypeScript
- Execute `npm run build` para verificar erros
- Certifique-se de que todos os tipos estão definidos em `types/game.ts`

### Problemas com gráficos
- Verifique se `recharts` foi instalado: `npm install recharts`
- Certifique-se de que o componente está renderizando no cliente (`'use client'`)

## 📞 Suporte

Para dúvidas ou problemas, verifique:
1. Console do navegador (F12)
2. Terminal onde o servidor está rodando
3. Arquivo README.md para mais informações

---

**Bom jogo! 🎮**


