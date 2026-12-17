from pydantic import BaseModel, Field

class ExpenseCreate(BaseModel):
    title: str
    amount: float = Field(gt=0)
    category: str