FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm i || true
COPY . .
RUN mkdir -p /app/uploads
EXPOSE 4000
CMD ["npm", "run", "start"]
