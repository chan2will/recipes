FROM node:20 AS build
ARG VITE_BACKEND_URL=https://recipe-backend-1003064839679.us-east1.run.app/api/v1
WORKDIR /build
COPY package.json .
COPY package-lock.json .
RUN npm install
COPY . .

RUN npm run build

FROM nginx as final
WORKDIR /usr/share/nginx/html
COPY --from=build /build/dist .
