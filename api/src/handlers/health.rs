use serde_json::{json};

use crate::http_response::ApiResponse;

pub async fn health() -> ApiResponse {
    ApiResponse::ok(json!({ "message": "OK" }))
}
