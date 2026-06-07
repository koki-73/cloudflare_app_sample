FROM node:22-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends vim \
  && rm -rf /var/lib/apt/lists/*

RUN corepack enable \
  && corepack prepare pnpm@latest --activate

WORKDIR /workspace/frontend
