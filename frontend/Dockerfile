FROM node:26.14.0-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends vim \
  && rm -rf /var/lib/apt/lists/*

RUN npm install --global pnpm@11.5.2

WORKDIR /workspace/frontend
