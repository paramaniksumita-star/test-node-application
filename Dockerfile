FROM node:20-alpine

WORKDIR /app
COPY app.js ./

ENV PORT=3021
ENV SERVICE_NAME=test-node-application
ENV LOG_FILE_PATH=/app/logs/test-node-application.log

EXPOSE 3021

CMD ["node", "app.js"]
