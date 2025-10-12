# ----------------------------------------------------------------------
# Stage 1: Builder - Installs dependencies and performs the Next.js build
# ----------------------------------------------------------------------
# We use node:20-alpine as a base for faster layer downloads and smaller image size
FROM node:20-alpine AS builder

# Set working directory inside the container
WORKDIR /app

# Set environment variable to suppress Next.js build telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# Copy package.json and package-lock.json first to cache the dependencies layer
COPY package.json package-lock.json ./

# Install dependencies. The 'build' script requires devDependencies, so we install all.
RUN npm install

# Copy the rest of the application code
COPY . .

# Run the Next.js production build command. This generates the .next folder.
RUN npm run build

# ----------------------------------------------------------------------
# Stage 2: Runner - Minimal environment to serve the production app
# ----------------------------------------------------------------------
# Use the same base image for consistency and minimal footprint
FROM node:20-alpine AS runner

# Set environment variables for production runtime
ENV NODE_ENV=production
# Ensure the Next.js server binds to the correct interface inside the container
ENV HOST=0.0.0.0

# Set working directory
WORKDIR /app

# Copy essential files from the builder stage:
# 1. Copy the production build output (.next folder)
COPY --from=builder /app/.next ./.next
# 2. Copy node_modules (only production dependencies are effectively needed here)
COPY --from=builder /app/node_modules ./node_modules
# 3. Copy public assets
COPY --from=builder /app/public ./public
# 4. Copy package.json (needed for the 'npm start' command)
COPY --from=builder /app/package.json ./package.json

# Expose the default Next.js port
EXPOSE 3000

# Start the Next.js production server using the 'start' script
# Note: Next.js handles the serving of static files and the API routes from the .next folder.
CMD ["npm", "run", "start"]
