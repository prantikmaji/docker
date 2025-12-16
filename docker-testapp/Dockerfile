FROM node:lts-alpine

WORKDIR /testapp

ENV PORT=5050
ENV MONGO_URL=mongodb://admin:qwerty@mongo:27017

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE ${PORT}

CMD ["node", "server.js"]

#run this command to create docker image from this Dockerfile
#docker build -t image_name:version . : 


