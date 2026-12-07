# ⚔️ Steam Undead Game - Nova Arquitetura (Django + React)

Migração de arquitetura realizada com sucesso:
- **Backend:** Python + Django 5 + Django Ninja (Swagger OpenAPI automático) + Uvicorn ASGI
- **Frontend:** React 19 + Vite + TypeScript + CSS Modules (Zero Tailwind, identidade visual autoral Dark Fantasy/Undead)
- **Banco de Dados:** Mantém o mesmo PostgreSQL / Supabase, preservando 100% dos dados existentes.
- **Deploy:** 100% independente da Vercel (Docker Compose, VPS, Coolify, Railway ou Render).

---

## 🚀 Como Executar

### 1. Backend (Django)
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate --fake-initial
python manage.py createsuperuser  # Cria o usuário do painel admin
uvicorn core.asgi:application --reload --port 8000
```
- **Painel Admin:** `http://localhost:8000/admin` (modere guias, cadastre medalhas e gerencie metas)
- **Documentação Interativa (Swagger):** `http://localhost:8000/api/docs`

---

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
- Acesse em: `http://localhost:5173`

---

### 3. Execução Direta via Docker (Tudo Junto)
```bash
docker compose up --build
```
- **Aplicação Completa:** Acesse em `http://localhost:3000` (Nginx unificado, aceito pela autenticação Steam OpenID)

---

## 🎨 Identidade Visual (Design Tokens)
Todos os estilos são geridos via CSS Modules e variáveis nativas em `frontend/src/styles/tokens.css`:
- `--accent-spectral`: Verde névoa/espectral para progresso e vida.
- `--accent-platinum`: Ouro envelhecido para troféus e platinas.
- `--accent-undead`: Roxo abissal para conquistas raras.
- `--font-display`: Tipografia 'Cinzel' para títulos e atmosfera épica.

