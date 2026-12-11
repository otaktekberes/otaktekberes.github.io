use axum::{http::header, response::IntoResponse, routing::get, Router};
use std::net::SocketAddr;
use tokio::net::TcpListener;

const INDEX_HTML: &str = include_str!("../static/teknoberes.html");
const STYLES_CSS: &str = include_str!("../static/teknoberes.css");
const APP_JS: &str = include_str!("../static/teknoberes.js");
const FORM_UTILS_JS: &str = include_str!("../static/form-utils.js");
const SERVICE_CONTENT_JS: &str = include_str!("../static/service-content.js");
const LOGO_SVG: &str = include_str!("../static/otaktek-logo.svg");
const LOGO_PNG: &[u8] = include_bytes!("../static/otaktek-logo.png");
const DARK_LOGO_PNG: &[u8] = include_bytes!("../static/otaktek-logo-dark.png");
const ICON_PNG: &[u8] = include_bytes!("../static/otaktek-icon.png");
const OG_IMAGE: &[u8] = include_bytes!("../static/og-image.png");
const TRACKING_JS: &str = include_str!("../static/tracking.js");
const SITEMAP_XML: &str = include_str!("../static/sitemap.xml");
const EN_HTML: &str = include_str!("../static/en.html");
const ROBOTS_TXT: &str = include_str!("../static/robots.txt");

async fn home() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/html; charset=utf-8")],
        INDEX_HTML,
    )
}

async fn styles() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/css; charset=utf-8")],
        STYLES_CSS,
    )
}

async fn script() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/javascript; charset=utf-8")],
        APP_JS,
    )
}

async fn form_utils() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/javascript; charset=utf-8")],
        FORM_UTILS_JS,
    )
}

async fn service_content() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/javascript; charset=utf-8")],
        SERVICE_CONTENT_JS,
    )
}

async fn logo() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "image/svg+xml; charset=utf-8")],
        LOGO_SVG,
    )
}

async fn logo_png() -> impl IntoResponse {
    ([(header::CONTENT_TYPE, "image/png")], LOGO_PNG)
}

async fn dark_logo_png() -> impl IntoResponse {
    ([(header::CONTENT_TYPE, "image/png")], DARK_LOGO_PNG)
}

async fn icon_png() -> impl IntoResponse {
    ([(header::CONTENT_TYPE, "image/png")], ICON_PNG)
}

async fn en() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/html; charset=utf-8")],
        EN_HTML,
    )
}

async fn og_image() -> impl IntoResponse {
    ([(header::CONTENT_TYPE, "image/png")], OG_IMAGE)
}

async fn tracking() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/javascript; charset=utf-8")],
        TRACKING_JS,
    )
}

async fn sitemap() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/xml; charset=utf-8")],
        SITEMAP_XML,
    )
}

async fn robots() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/plain; charset=utf-8")],
        ROBOTS_TXT,
    )
}

async fn health() -> &'static str {
    "ok"
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let app = Router::new()
        .route("/", get(home))
        .route("/styles.css", get(styles))
        .route("/app.js", get(script))
        .route("/form-utils.js", get(form_utils))
        .route("/service-content.js", get(service_content))
        .route("/otaktek-logo.svg", get(logo))
        .route("/otaktek-logo.png", get(logo_png))
        .route("/otaktek-logo-dark.png", get(dark_logo_png))
        .route("/otaktek-icon.png", get(icon_png))
        .route("/en.html", get(en))
        .route("/og-image.png", get(og_image))
        .route("/tracking.js", get(tracking))
        .route("/sitemap.xml", get(sitemap))
        .route("/robots.txt", get(robots))
        .route("/health", get(health));

    let address: SocketAddr = std::env::var("BIND_ADDR")
        .unwrap_or_else(|_| "127.0.0.1:3000".to_string())
        .parse()?;
    let listener = TcpListener::bind(address).await?;

    println!("OtakTek_Beres landing page berjalan di http://{address}");
    axum::serve(listener, app).await?;
    Ok(())
}
