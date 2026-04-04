# Build Stage
FROM node:22-alpine AS builder
# Install dependencies for bcrypt
RUN apk add --no-cache make gcc g++ python3
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Runtime Stage
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
# Copy modules and source from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/src ./src

USER node
EXPOSE 3001

# Using the path from your package.json start script
CMD ["node", "src/app.js"]