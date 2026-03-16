FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/frontend/package*.json ./apps/frontend/

# Copy source code
COPY apps/frontend ./apps/frontend

# Generate package-lock.json
RUN npm install --package-lock-only

# Install dependencies
RUN npm ci

# Set API base for build
ENV VITE_API_BASE=http://backend:3000

# Build the frontend
RUN npm run build -w @mks/frontend

# Expose port
EXPOSE 5173

# Command to run
CMD ["npm", "run", "preview", "-w", "@mks/frontend"]