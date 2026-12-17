from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import FRONTEND_ORIGINS
from routers import expenses, websocket

app = FastAPI(title="Expense Tracker API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(expenses.router)
app.include_router(websocket.router)
@app.get("/")
def home():
    return {"message": "Expense Tracker API работает"}