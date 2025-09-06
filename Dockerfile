FROM node:lts-alpine3.21 AS BASE
WORKDIR /app
COPY package.json .
COPY package-lock.json .
COPY tsconfig.json .
RUN npm install
COPY . .
RUN npm run build

FROM node:lts-alpine3.21 AS PROD
WORKDIR /
COPY --from=BASE /app/node_modules /node_modules
COPY --from=BASE /app/dist /dist
COPY --from=BASE /app/package.json .
COPY --from=BASE /app/package-lock.json .
CMD ["npm", "run", "start"]
