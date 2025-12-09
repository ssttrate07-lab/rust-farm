use axum::{routing::{get, post}, Router, response::IntoResponse, Json};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;

#[derive(Serialize)]
struct Me { name: String, steamid: String }

async fn me() -> impl IntoResponse {
    let demo = Me { name: "DemoUser".to_string(), steamid: "76561198000000000".to_string() };
    Json(demo)
}

async fn start_steam() -> impl IntoResponse {
    // In production: build Steam OpenID redirect URL and return Redirect
    (axum::http::StatusCode::OK, "Start Steam OpenID on server (implement redirect)")
}

async fn player_server() -> impl IntoResponse {
    Json(serde_json::json!({"server_id":"demo-1","name":"Demo Server"}))
}

async fn clan_join() -> impl IntoResponse {
    (axum::http::StatusCode::OK, "Joined (demo)")
}

async fn farm_report() -> impl IntoResponse {
    (axum::http::StatusCode::OK, "Report received (demo)")
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/api/me", get(me))
        .route("/auth/steam", get(start_steam))
        .route("/api/player/server", get(player_server))
        .route("/api/clan/join", post(clan_join))
        .route("/api/farm/report", post(farm_report));

    let addr = SocketAddr::from(([0,0,0,0], 8080));
    println!("Listening on {}", addr);
    axum::Server::bind(&addr).serve(app.into_make_service()).await.unwrap();
}
