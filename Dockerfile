
# 1. Use Node.js 20 as the base environment
FROM node:20-alpine

# 2. Create a working folder inside the container
WORKDIR /app

# 3. Copy package files into the container
COPY package*.json ./

# 4. Install production dependencies
RUN npm ci --omit=dev

# 5. Copy our backend source code
COPY src ./src

# 6. Our backend uses port 3001
EXPOSE 3001

# 7. Start the backend application
CMD ["npm", "start"]
