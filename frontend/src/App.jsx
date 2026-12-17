import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import ActivityFeed from "./components/ActivityFeed";
import "./style.css";

const API_URL = "http://127.0.0.1:8000";
const WS_URL = "ws://127.0.0.1:8000/ws";

export default function App() {
  const [connected, setConnected] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [activity, setActivity] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/expenses`)
      .then((response) => response.json())
      .then(setExpenses)
      .catch(() => setError("Не удалось загрузить расходы. Проверьте запуск backend."));

    const socket = new WebSocket(WS_URL);
    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);
    socket.onerror = () => setError("Не удалось подключиться к WebSocket.");
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "expense_created") {
        setExpenses((items) => items.some((item) => item.id === data.expense.id) ? items : [data.expense, ...items]);
        addActivity(`Добавлен расход «${data.expense.title}» на ${formatMoney(data.expense.amount)}`);
      }
    };
    return () => socket.close();
  }, []);

  function addActivity(text) {
    const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    setActivity((items) => [{ text, time }, ...items].slice(0, 8));
  }

  async function createExpense(expense) {
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/expenses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Не удалось сохранить расход");
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div><p className="eyebrow">ЛИЧНЫЕ ФИНАНСЫ · FASTAPI + REACT</p><h1>Трекер расходов</h1></div>
        <div className="connection"><span className={connected ? "dot online" : "dot"} />{connected ? "Live подключение" : "Нет соединения"}</div>
      </header>
      <p className="intro">Добавляйте траты и смотрите обновления сразу во всех открытых вкладках.</p>
      {error && <p className="error">{error}</p>}
      <div className="dashboard-grid">
        <ExpenseForm onCreate={createExpense} disabled={!connected} />
        <ExpenseSummary expenses={expenses} />
        <ExpenseList expenses={expenses} />
        <ActivityFeed items={activity} />
      </div>
    </main>
  );
}

function formatMoney(value) {
  return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" }).format(value);
}