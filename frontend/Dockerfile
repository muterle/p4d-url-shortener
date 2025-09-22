FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build || true
RUN npm install -g http-server
CMD ["http-server","dist","-p","80"]
