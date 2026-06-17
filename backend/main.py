from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import get_settings
from routes.auth_routes import router as auth_router
from routes.event_routes import router as event_router
from routes.registration_routes import router as registration_router
from routes.rating_routes import router as rating_router
from routes.qrcode_routes import router as qrcode_router
from routes.report_routes import router as report_router
from routes.discovery_routes import router as discovery_router

settings = get_settings()

# Initialize FastAPI app
app = FastAPI(
    title="EventsVApp API",
    description="University events management system",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(event_router)
app.include_router(registration_router)
app.include_router(rating_router)
app.include_router(qrcode_router)
app.include_router(report_router)
app.include_router(discovery_router)


@app.get("/")
def read_root():
    """API health check."""
    return {
        "message": "EventsVApp API is running",
        "version": "1.0.0",
        "status": "healthy"
    }


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.api_host,
        port=settings.api_port,
        reload=settings.api_reload
    )
