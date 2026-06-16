FROM node:20

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --silent

# Copy source and build for production
COPY . .
RUN npm run build

EXPOSE 5173

# Serve the built app using Vite preview bound to 0.0.0.0 so it's reachable from host
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
