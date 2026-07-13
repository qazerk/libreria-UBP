FROM oven/bun:alpine
WORKDIR /app
COPY bun.lock package.json ./
RUN bun install --frozen-lockfile --verbose
COPY . .
EXPOSE 5173
CMD ["bun", "run", "dev", "--host"]