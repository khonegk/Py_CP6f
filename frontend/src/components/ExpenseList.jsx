const money = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" });

export default function ExpenseList({ expenses }) {
  return (
    <section className="card">
      <p className="eyebrow">ИСТОРИЯ</p>
      <h2>Последние расходы</h2>
      {expenses.length === 0 && <p className="muted">Расходов пока нет. Добавьте первую запись.</p>}
      <div className="expense-list">
        {expenses.map((expense) => (
          <article className="expense" key={expense.id}>
            <div className="expense-info"><strong>{expense.title}</strong><span>{expense.category} · {expense.date}</span></div>
            <strong className="expense-amount">−{money.format(expense.amount)}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}