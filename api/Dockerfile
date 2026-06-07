FROM rust:1.94.1-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    pkg-config \
    vim \
    libssl-dev \
  && rm -rf /var/lib/apt/lists/*

RUN rustup target add wasm32-unknown-unknown

RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
  && apt-get update \
  && apt-get install -y --no-install-recommends nodejs \
  && rm -rf /var/lib/apt/lists/*

RUN corepack enable \
  && corepack prepare pnpm@latest --activate

RUN cargo install worker-build --locked
RUN cargo install cargo-generate --locked

ENV USER=api_sample
ENV PATH=/usr/local/cargo/bin:${PATH}

WORKDIR /workspace/api
