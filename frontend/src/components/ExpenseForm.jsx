import { useState } from "react";

const CATEGORIES = ["Продукты", "Транспорт", "Дом", "Развлечения", "Другое"];

export default function ExpenseForm({ onCreate, disabled }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim() || Number(amount) <= 0) return;
    await onCreate({ title: title.trim(), amount: Number(amount), category });
    setTitle("");
    setAmount("");
  }
  return (
    <section className="card">
      <p className="eyebrow">НОВАЯ ЗАПИСЬ</p>
      <h2>Добавить расход</h2>
      <form className="expense-form" onSubmit={submit}>
        <label>На что потратили<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Например, продукты" /></label>
        <label>Сумма, ₽<input type="number" min="1" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" /></label>
        <label>Категория<select value={category} onChange={(event) => setCategory(event.target.value)}>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
        <button disabled={disabled || !title.trim() || Number(amount) <= 0}>Сохранить расход</button>
      </form>
    </section>
  );
}