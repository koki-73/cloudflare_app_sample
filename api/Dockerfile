FROM node:26.14.0-bookworm-slim AS node

FROM rust:1.96.1-bookworm

COPY --from=node /usr/local/ /usr/local/

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    pkg-config \
    vim \
    libssl-dev \
  && rm -rf /var/lib/apt/lists/*

RUN rustup target add wasm32-unknown-unknown \
  && rustup component add clippy

RUN npm install --global pnpm@11.5.2

RUN cargo install worker-build --version 0.9.0 --locked
RUN cargo install cargo-generate --locked

ENV USER=api_sample

WORKDIR /workspace/api
