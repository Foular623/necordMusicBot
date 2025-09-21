FROM node:22-alpine

ENV TOKEN=""
ENV LAVALINK_IP=""
ENV LAVALINK_PASSWD=pingas
ENV LAVALINK_PORT=2333

WORKDIR /app

COPY ./src ./src
COPY package*.json ./

RUN npm install --only=production
RUN npm run build

CMD ["node", "dist/main.js"]