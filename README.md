# 🎮 Jogo Educativo - Bullying Escolar

Jogo educativo de tabuleiro sobre bullying escolar desenvolvido para alunos do ensino fundamental.

## 📋 Sobre o Projeto

Este é um jogo educativo interativo que visa ensinar alunos do ensino fundamental sobre bullying escolar através de situações-problema contextualizadas. O jogo apresenta diferentes tipos de bullying (físico e material, verbal e psicológico, social/relacional, virtual e preconceito e discriminação) e ajuda os alunos a identificarem e responderem adequadamente a essas situações.

### 🎓 Contexto Acadêmico

Este trabalho foi desenvolvido como parte da cadeira de **Sistemas Tutores** do **Mestrado em Informática na Educação** do **Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul (IFRS)**.

**Orientadores:**
- Prof. Dr. Fabio Yoshimitsu Okuyama
- Prof. Dra. Marcia Hafele Islabão Franco

### 🤖 Desenvolvimento com IA

Este projeto foi construído em conjunto com **agentes de IA** e ferramentas de inteligência artificial:

- **Notebook LM** - Utilizado para validação, confirmação e estudos sobre bullying nas escolas
- **Perplexity** - Utilizado para pesquisa, validação e estudos sobre bullying nas escolas

### 📚 Base de Conhecimento

O desenvolvimento do jogo e a criação do banco de perguntas foram fundamentados em **mais de 30 fontes únicas**, incluindo:

- Artigos científicos sobre bullying escolar
- Estudos acadêmicos sobre prevenção e intervenção
- Folders e materiais educativos
- Blogs especializados em educação e psicologia escolar
- Publicações sobre convivência escolar e mediação de conflitos

Essas fontes foram utilizadas para o aprendizado dos agentes de IA, garantindo que as situações-problema e as explicações pedagógicas sejam fundamentadas em evidências científicas e práticas educacionais validadas.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones
- **Supabase** (preparado para integração) - Banco de dados e autenticação

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd bullygame
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em desenvolvimento:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:3000
```

## 🎯 Funcionalidades

### Jogo
- ✅ Tabuleiro com 50 casas em linha única (jornada de crescimento)
- ✅ Sistema de dado para avançar no tabuleiro
- ✅ Banco de perguntas com situações realistas extraídas de fontes acadêmicas
- ✅ Feedback imediato sobre respostas
- ✅ Rastreamento de perfis escolhidos

### Relatório Final
- ✅ Diagnóstico educativo baseado em análise de perfis
- ✅ Dicas de convivência saudável personalizadas
- ✅ Recomendações educativas

## 📊 Tipos de Bullying

- **Físico e Material** (Vermelho): Empurrões, agressões físicas, danos a materiais
- **Verbal e Psicológico** (Laranja): Apelidos, xingamentos, piadas ofensivas, humilhação
- **Social/Relacional** (Roxo): Exclusão, isolamento social, boatos
- **Virtual** (Azul): Cyberbullying, mensagens ofensivas online
- **Preconceito e Discriminação** (Vermelho Escuro): Racismo, intolerância, discriminação

## 👥 Perfis Identificados

- **Interventor Positivo**: Intervém de forma construtiva em situações de bullying
- **Agressor**: Pratica bullying
- **Vítima**: Sofre bullying
- **Vítima-Agressora**: Sofre e também pratica bullying
- **Espectador**: Observa sem intervir

## 📁 Estrutura do Projeto

```
bullygame/
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   └── globals.css        # Estilos globais
├── components/            # Componentes React
│   ├── GameStart.tsx     # Tela inicial
│   ├── GameBoard.tsx     # Tabuleiro do jogo
│   ├── QuestionModal.tsx # Modal de perguntas
│   └── GameReport.tsx    # Relatório final
├── data/                 # Dados do jogo
│   └── bullying-questions.json  # Banco de perguntas
├── types/                # Tipos TypeScript
│   └── game.ts           # Tipos do jogo
└── utils/                # Utilitários
    └── gameUtils.ts      # Funções auxiliares
```

## 🎲 Como Jogar

1. **Início**: Digite seu nome e clique em "Começar Jogo"
2. **Jogar**: Role o dado para avançar no tabuleiro
3. **Responder**: Quando parar em uma casa, responda a situação apresentada
4. **Feedback**: Receba explicações sobre sua resposta
5. **Finalizar**: Ao chegar na casa 50, veja seu diagnóstico educativo

## 🚀 Deploy

### Vercel (Recomendado - Gratuito)

1. Faça push do código para GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Conecte seu repositório
4. Deploy automático!

### Outras Plataformas

O projeto também pode ser deployado em:
- Netlify
- Railway
- Render

## 📝 Licença

Este projeto é educacional e foi desenvolvido para fins acadêmicos como parte do Mestrado em Informática na Educação do IFRS.

## 🙏 Agradecimentos

Agradecimentos especiais aos orientadores Prof. Dr. Fabio Yoshimitsu Okuyama e Prof. Dra. Marcia Hafele Islabão Franco pela orientação e suporte durante o desenvolvimento deste trabalho.

---

**Desenvolvido com ❤️ para educação e prevenção do bullying escolar**
