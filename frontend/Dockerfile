FROM node:20-alpine

WORKDIR /app

# 1. Copia primeiro apenas as definições de dependências para aproveitar o cache do Docker
COPY package*.json ./

# 2. Instala as dependências dentro do container Linux
RUN npm install

# 3. Copia o restante do código fonte do frontend
COPY . .

# 4. Expõe a porta padrão do servidor de desenvolvimento do Vite
EXPOSE 5173

# 5. Roda o servidor do Vite escutando em todas as interfaces de rede (0.0.0.0)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
