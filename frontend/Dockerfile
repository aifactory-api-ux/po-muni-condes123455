FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_PAC_SERVICE_URL=http://pac-service:9001
ARG VITE_DOCUMENT_SERVICE_URL=http://document-service:9002
ARG VITE_ITEM_SERVICE_URL=http://item-service:9003
ARG VITE_USER_SERVICE_URL=http://user-service:9004
ENV VITE_PAC_SERVICE_URL=$VITE_PAC_SERVICE_URL
ENV VITE_DOCUMENT_SERVICE_URL=$VITE_DOCUMENT_SERVICE_URL
ENV VITE_ITEM_SERVICE_URL=$VITE_ITEM_SERVICE_URL
ENV VITE_USER_SERVICE_URL=$VITE_USER_SERVICE_URL
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]