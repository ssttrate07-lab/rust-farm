# Backend Dockerfile - Rust (slim)
FROM rust:1.72-slim AS builder
WORKDIR /usr/src/app
COPY backend/Cargo.toml backend/Cargo.lock ./
COPY backend/src ./src
RUN apt-get update && apt-get install -y pkg-config libssl-dev musl-tools ca-certificates && rm -rf /var/lib/apt/lists/*
RUN rustup target add x86_64-unknown-linux-musl || true
RUN cargo build --release

FROM debian:bookworm-slim
WORKDIR /usr/local/bin
COPY --from=builder /usr/src/app/target/release/rust_clan_farm_tracker_backend .
EXPOSE 8080
CMD ["/usr/local/bin/rust_clan_farm_tracker_backend"]
