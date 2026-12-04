FROM node:22-alpine

RUN apk update && apk upgrade --no-cache && npm install -g npm@latest

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .
RUN npx tsc --noEmit

CMD ["npm", "test"]
