const money = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" });

export default function ExpenseSummary({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return (
    <section className="card summary-card">
      <p className="eyebrow">ВСЕГО ЗАПИСЕЙ: {expenses.length}</p>
      <h2>Общие расходы</h2>
      <p className="total">{money.format(total)}</p>
      <p className="muted">Сумма расходов в списке</p>
    </section>
  );
}