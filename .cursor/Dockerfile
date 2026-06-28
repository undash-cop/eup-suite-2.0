FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
	git \
	ca-certificates \
	&& apt-get clean \
	&& rm -rf /var/lib/apt/lists/*

RUN corepack enable

WORKDIR /workspace
