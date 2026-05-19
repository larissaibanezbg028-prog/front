# 🏥 Sistema de Consultório Médico - Frontend

Um frontend moderno e responsivo para gerenciamento de consultórios médicos, desenvolvido com React, Vite e React Router.

## 🎯 Funcionalidades Implementadas

### 1. **Gerenciamento de Pacientes**

- ✅ Listar todos os pacientes cadastrados
- ✅ Cadastrar novo paciente com formulário completo
- ✅ Editar dados existentes do paciente
- ✅ Deletar paciente (com confirmação)
- ✅ **[ELEMENTO EXTRA]** Ver Dossiê completo com histórico de consultas e timeline visual

**Atributos do Paciente:**

- Nome
- CPF
- Idade
- Telefone

### 2. **Gerenciamento de Médicos**

- ✅ Listar todos os médicos
- ✅ Cadastrar novo médico
- ✅ Editar dados do médico
- ✅ Deletar médico

**Atributos do Médico:**

- Nome
- Especialidade
- CRM (Conselho Regional de Medicina)
- Telefone

### 3. **Gerenciamento de Consultas**

- ✅ Listar todas as consultas agendadas
- ✅ Agendar nova consulta (com seleção de Paciente e Médico)
- ✅ Editar data/hora da consulta
- ✅ Cancelar/deletar consulta

**Atributos da Consulta:**

- Data (dependência do Paciente)
- Hora
- Paciente FK (Foreign Key)
- Médico FK (Foreign Key)

### 4. **Dossiê do Paciente** ⭐ (Elemento Extra Original)

- 📅 **Timeline Visual**: Exibe todas as consultas em ordem cronológica com marcadores numerados
- 📊 **Dashboard de Estatísticas**: Cards com informações agregadas
- 👨‍⚕️ **Histórico Organizado**: Mostra data, hora, médico e especialidade
- 📈 **Métricas em Tempo Real**: Total de consultas, médicos consultados, especialidades

## 🚀 Como Iniciar

### Pré-requisitos

- Node.js 14+
- npm ou yarn
- Backend API rodando em `http://localhost:8080`

### Instalação e Execução

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (com HMR)
npm run dev
```

A aplicação estará disponível em **`http://localhost:5174/`** (ou porta alternativa se 5173 estiver ocupada)

## 📁 Estrutura do Projeto

```
src/
├── pages/
│   ├── PacienteList.jsx          # Listagem com botão "Ver Dossiê"
│   ├── PacienteCreate.jsx        # Formulário de novo paciente
│   ├── PacienteEdit.jsx          # Edição de paciente
│   ├── PacienteDossie.jsx        # ⭐ [ELEMENTO EXTRA] Timeline e estatísticas
│   ├── MedicoList.jsx
│   ├── MedicoCreate.jsx
│   ├── MedicoEdit.jsx
│   ├── ConsultaList.jsx
│   ├── ConsultaCreate.jsx
│   └── ConsultaEdit.jsx
├── services/
│   └── api.js                    # Configuração Axios baseURL
├── styles/
│   ├── global.css                # Navbar e estilos globais
│   ├── list.css                  # Cards e botões de listagem
│   ├── form.css                  # Formulários de criação/edição
│   └── dossie.css                # ⭐ Timeline e dashboard
└── App.jsx                        # Roteamento principal
```

## 🔗 Rotas Disponíveis

| Rota                    | Componente     | Descrição                     |
| ----------------------- | -------------- | ----------------------------- |
| `/`                     | Redirect       | Redireciona para `/pacientes` |
| `/pacientes`            | PacienteList   | Listar pacientes              |
| `/pacientes/create`     | PacienteCreate | Formulário novo paciente      |
| `/pacientes/edit/:id`   | PacienteEdit   | Editar paciente               |
| `/pacientes/dossiê/:id` | PacienteDossie | ⭐ Ver dossiê com timeline    |
| `/medicos`              | MedicoList     | Listar médicos                |
| `/medicos/create`       | MedicoCreate   | Formulário novo médico        |
| `/medicos/edit/:id`     | MedicoEdit     | Editar médico                 |
| `/consultas`            | ConsultaList   | Listar consultas              |
| `/consultas/create`     | ConsultaCreate | Agendar consulta              |
| `/consultas/edit/:id`   | ConsultaEdit   | Editar consulta               |

## ⭐ Elemento Extra: Dossiê Digital do Paciente

### O que é?

Um componente visual avançado que exibe o histórico completo de consultas de cada paciente através de uma **timeline interativa**, complementado por um **dashboard de estatísticas**.

### Características:

1. **Timeline Cronológica**
   - Consultas ordenadas por data (mais recentes primeiro)
   - Marcadores numerados para fácil navegação
   - Informações do médico (nome, especialidade, CRM)
   - Formatação clara de data e hora

2. **Estatísticas Agregadas**
   - Total de consultas realizadas
   - Quantidade de médicos únicos consultados
   - Quantidade de especialidades diferentes
   - Cards com gradientes coloridos

3. **Design Profissional**
   - Timeline com linhas conectoras
   - Responsivo (mobile, tablet, desktop)
   - Animações ao hover nos cards
   - Cores coerentes com o tema do app

### Como Acessar?

1. Ir para "Pacientes"
2. Clicar em "Ver Dossiê" em qualquer paciente
3. Visualizar histórico completo e estatísticas

### Por que é Original?

✅ Não foi visto em aula
✅ Implementa padrão timeline profissional
✅ Forma parte considerável do projeto (~200 linhas código + CSS)
✅ Melhora significativamente UX
✅ Realista para sistema médico real

## 📡 Endpoints de API Esperados

O frontend consome os seguintes endpoints:

```
PACIENTES
├── GET    /pacientes            → Lista todos
├── GET    /pacientes/:id        → Um específico
├── POST   /pacientes            → Criar novo
├── PUT    /pacientes/:id        → Atualizar
└── DELETE /pacientes/:id        → Deletar

MÉDICOS
├── GET    /medicos
├── GET    /medicos/:id
├── POST   /medicos
├── PUT    /medicos/:id
└── DELETE /medicos/:id

CONSULTAS
├── GET    /consultas
├── GET    /consultas/:id
├── POST   /consultas
├── PUT    /consultas/:id
└── DELETE /consultas/:id
```

## 🎨 Design e Cores

- **Navbar**: #1e293b (Cinza escuro)
- **Botão Editar**: #2563eb (Azul)
- **Botão Deletar**: #dc2626 (Vermelho)
- **Botão Ver Dossiê**: #10b981 (Verde)
- **Timeline**: Gradientes roxos, rosa e ciano
- **Background**: #f4f6f9 (Cinza claro)

## 💾 Tecnologias Utilizadas

- **React 18** - Biblioteca UI
- **Vite 7.3** - Build tool (ultra rápido)
- **React Router v6** - Roteamento SPA
- **Axios** - HTTP client
- **CSS3** - Estilização com gradientes, flexbox e grid

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor dev com HMR
npm run build    # Build para produção
npm run lint     # Verifica código
npm run preview  # Preview do build
```

## ⚙️ Configurações

### API Base URL

Editar em `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: "http://localhost:8080",
});
```

## 📝 Notas Importantes

1. ✅ **Dependências de Dados**: As consultas têm relacionamentos (FK) com Paciente e Médico
2. ✅ **Estado Reativo**: Usa hooks React (useState, useEffect)
3. ✅ **Validações**: Confirmação antes de deletar, validação de campos obrigatórios
4. ✅ **Responsivo**: Funciona em desktop, tablet e mobile
5. ✅ **Erros Tratados**: Console mostra detalhes de erros de API

## 🐛 Troubleshooting

| Problema                | Solução                                              |
| ----------------------- | ---------------------------------------------------- |
| "Cannot find module..." | Rodar `npm install`                                  |
| "Cannot reach API"      | Verificar se backend está em `http://localhost:8080` |
| "Dados não carregam"    | Abrir DevTools (F12) → Console para ver erros        |
| "Porta 5173 em uso"     | Vite usa automaticamente 5174                        |

## 📦 Build para Produção

```bash
npm run build
# Arquivos em ./dist/
```

---

**🎓 Trabalho Avaliativo - Disciplina de Desenvolvimento Web**

**Data**: 25 de Abril de 2026

**Status**: ✅ Completo e Funcional

**Link Backend**: [Repositório da API](https://github.com/seu-usuario/api-consultorio)
