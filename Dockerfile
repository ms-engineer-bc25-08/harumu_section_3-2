FROM node:20-alpine

# 依存に必要な追加パッケージ（ファイル監視安定のため）
RUN apk add --no-cache libc6-compat

WORKDIR /app

COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
# あるものを優先（npm / pnpm / yarn）。ここでは npm を使用。
RUN npm ci || npm install

COPY . .

EXPOSE 5173

ENV CHOKIDAR_USEPOLLING=true
ENV WATCHPACK_POLLING=true

CMD ["npm", "run", "dev:docker"]
