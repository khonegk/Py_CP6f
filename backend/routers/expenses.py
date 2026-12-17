from datetime import date
from fastapi import APIRouter
from models.schemas import ExpenseCreate
from routers.websocket import manager

router = APIRouter(prefix="/api/expenses", tags=["expenses"])

expenses = []
next_id = 1

@router.get("")
def get_expenses():
    return expenses

@router.post("")
async def create_expense(data: ExpenseCreate):
    global next_id
    expense = {
        "id": next_id,
        **data.model_dump(),
        "date": date.today().isoformat(),
    }
    next_id += 1
    expenses.insert(0, expense)
    await manager.broadcast({"type": "expense_created", "expense": expense})
    return expense