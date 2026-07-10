#FROM node:20-alpine AS build
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# RUN npm run build

# FROM ngnix:alpine

# COPY --from=build /app/dist /usr/share/ngnix/html

EXPOSE 5147

CMD ["npm", "run", "dev", "--", "--host"]
# CMD ["ngnix", "-g", "daemon off;"]