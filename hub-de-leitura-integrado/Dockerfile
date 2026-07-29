FROM node:18-alpine

# Instala bibliotecas necessárias para compilar dependências nativas (como o bcrypt e sqlite3) no Alpine
RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

ENV HOST=0.0.0.0
ENV PORT=3000

CMD ["npm", "start"]