FROM node:21

ENV NEXT_TELEMETRY_DISABLED=1

RUN npm install -g pnpm

WORKDIR /app

# # Copy everything
# COPY . .

# # Always install (don't use frozen-lockfile in development)
# RUN pnpm install

EXPOSE 3000

CMD ["pnpm", "dev"]