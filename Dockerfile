FROM node:22-alpine

RUN apk update && apk upgrade --no-cache

WORKDIR /app

COPY package*.json ./
RUN npm install && npm audit fix --force

COPY . .
RUN npx tsc --noEmit

CMD ["npm", "test"]
