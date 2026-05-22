# 🏋️ Gerador de Treinos com IA

**Personal Trainer Virtual** alimentado por inteligência artificial (Google Gemini).  
Crie treinos personalizados de acordo com o **nível**, **objetivo** e **equipamentos disponíveis** do aluno.

> Desenvolvido por **João Pedro Stadler**

![Status](https://img.shields.io/badge/status-ativo-brightgreen)
![Flask](https://img.shields.io/badge/Flask-2.0+-blue)
![Gemini](https://img.shields.io/badge/Gemini-API-orange)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## ✨ Demonstração

🔗 **Acesse o projeto online (Vercel):**  
`[COLE AQUI O LINK DO SEU DEPLOY NA VERCEL]`

> *Substitua o texto acima pelo link gerado após o deploy.*

---

## 🎯 Funcionalidades

- ✅ Geração de treinos com base em **nível** (Iniciante, Intermediário, Avançado)
- ✅ **Objetivo personalizado** (Hipertrofia, Emagrecimento, Força, Resistência...)
- ✅ Suporte a **equipamentos** (halteres, barra, crossover, peso corporal...)
- ✅ Resposta **estruturada em JSON** com:
  - Nome criativo do treino
  - Duração estimada
  - Lista de exercícios (com séries, repetições e cargas)
  - Modo de execução passo a passo
- ✅ Interface escura moderna e responsiva
- ✅ API RESTful pronta para integração com frontend ou apps

---

## 🧠 Tecnologias Utilizadas

| Camada        | Tecnologia                          |
|---------------|-------------------------------------|
| Backend       | Python + Flask                      |
| IA            | Google Gemini API (modelo `gemini-2.0-flash-lite`) |
| Frontend      | HTML5, CSS3, JavaScript puro        |
| Estilo        | Design system próprio (dark mode / dourado) |
| Deploy        | Vercel (frontend) + Render / Fly.io (backend) |

---

## 📦 Estrutura do Projeto
.
├── backend/
│ ├── app.py # Servidor Flask + rotas
│ ├── config.py # Schema e instrução do Gemini
│ └── requirements.txt
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
└── README.md

text

---

## 🚀 Como executar localmente

### 1. Backend (Flask)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # ou .\venv\Scripts\activate no Windows
pip install -r requirements.txt
Crie um arquivo .env na pasta backend com sua chave da API Gemini:

env
GEMINI_API_KEY=SUA_CHAVE_AQUI
Execute o servidor:

bash
python app.py
O backend estará disponível em http://localhost:5000.

2. Frontend
Abra o arquivo frontend/index.html diretamente no navegador
ou sirva com um servidor local (ex: Live Server, python -m http.server).

Certifique‑se de que o JavaScript esteja apontando para a URL correta do backend.
No script.js, ajuste a constante:

javascript
const API_URL = 'http://localhost:5000/generate';
🧪 Exemplo de requisição à API
Endpoint: POST /generate

Body (JSON):

json
{
  "nivel": "Intermediário",
  "objetivo": "Hipertrofia de peito e tríceps",
  "equipamentos": ["halteres", "barra", "crossover"]
}
Resposta (exemplo parcial):

json
{
  "status": "success",
  "treino_gerado": {
    "nome_do_treino": "Supremo Peitoral",
    "nivel": "Intermediário",
    "duracao_estimada": "50 min",
    "exercicios": [
      "Supino reto com barra: 4x10 (40kg)",
      "Crucifixo com halteres: 3x12 (14kg cada)"
    ],
    "modo_de_execucao": [
      "Aquecimento: 5 min de rotação de ombros",
      "Execute os exercícios em supersérie"
    ]
  }
}
🌐 Deploy na Vercel (Frontend)
Coloque os arquivos index.html, style.css e script.js em um repositório GitHub.

Acesse Vercel e importe o repositório.

Nas variáveis de ambiente do projeto Vercel, defina:

VITE_API_URL (se usar Vite) ou simplesmente altere a URL da API no script.js para o endereço do seu backend hospedado.

O frontend estará pronto em segundos.

⚠️ Importante: O backend (Flask) precisa estar hospedado em algum serviço como Render, Fly.io ou PythonAnywhere – a Vercel não executa código Python nativamente.
Depois de hospedar o backend, atualize a API_URL no frontend com a URL pública dele.

📄 Licença
Este projeto está sob a licença MIT. Sinta‑se livre para usar, modificar e distribuir.

👨‍💻 Autor
João Pedro Stadler
Personal Trainer & Desenvolvedor
EMAIL: joaopedrostadlerroza.senai@gmail.com
LINKEDIN: https://www.linkedin.com/in/jo%C3%A3o-pedro-stadler-6ab4583b6/
GITHUB: https://github.com/Jpsantosx

🙏 Agradecimentos
Google Gemini API – pela geração inteligente dos treinos

Flask e comunidade open source – pela base do backend

Todos que testarem e ajudarem a evoluir o projeto 💪

text

---

### ✍️ Como usar

1. Copie o conteúdo acima e salve como `README.md` na raiz do seu projeto.
2. Após fazer o deploy do **backend** e do **frontend** na Vercel, substitua o texto `[COLE AQUI O LINK DO SEU DEPLOY NA VERCEL]` pelo link real.
3. Ajuste os links do LinkedIn, GitHub e o email do autor conforme desejar.

Se precisar de um README mais enxuto ou com mais detalhes de configuração do backend em produção, é só avisar!