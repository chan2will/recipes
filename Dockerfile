FROM node:20 AS build
ARG VITE_BACKEND_URL=https://studious-robot-q77qjvpgxv24g4g-3001.app.github.dev/api/v1
WORKDIR /build
COPY package.json .
COPY package-lock.json .
RUN npm install
COPY . .

RUN npm run build

FROM nginx as final
WORKDIR /usr/share/nginx/html
COPY --from=build /build/dist .
