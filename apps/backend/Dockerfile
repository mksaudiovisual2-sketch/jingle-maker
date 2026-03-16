FROM node:18-alpine

RUN apk add --no-cache openssl

ENV PRISMA_CLI_BINARY_TARGETS="linux-musl"

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/config/package*.json ./packages/config/

# Copy source code
COPY apps/backend ./apps/backend
COPY packages/config ./packages/config

# Generate package-lock.json
RUN npm install --package-lock-only

# Install dependencies
RUN npm ci

# Generate Prisma client
RUN npm run db:generate -w @mks/backend

# Build the backend
RUN npm run build -w @mks/backend

# Expose port
EXPOSE 3000

# Command to run
CMD ["npm", "run", "start", "-w", "@mks/backend"]