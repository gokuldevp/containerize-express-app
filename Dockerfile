FROM node:22

WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./
# install dependencies
RUN npm ci
# Copy source code to the app
COPY src/index.js index.js
# Expose the port the app runs on
EXPOSE 3000
# Start the application
CMD ["node", "index.js"]