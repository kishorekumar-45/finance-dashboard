import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const COLORS = ["#00E5BE", "#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF"];

const initialTransactions = [
  { id: 1, desc: "Salary", amount: 4500, type: "income", category: "Work", date: "2026-05-01" },
  { id: 2, desc: "Netflix", amount: -15, type: "expense", category: "Entertainment", date: "2026-05-02" },
  { id: 3, desc: "Groceries", amount: -120, type: "expense", category: "Food", date: "2026-05-03" },
  { id: 4, desc: "Rent", amount: -1200, type: "expense", category: "Housing", date: "2026-05-04" },
  { id: 5, desc: "Freelance", amount: 800, type: "income", category: "Work", date: "2026-05-05" },
  { id: 6, desc: "Gym", amount: -50, type: "expense", category: "Health", date: "2026-05-06" },
  { id: 7, desc: "Electricity", amount: -90, type: "expense", category: "Utilities", date: "2026-05-07" },
  { id: 8, desc: "Dinner out", amount: -65, type: "expense", category: "Food", date: "2026-05-07" },
  { id: 9, desc: "Amazon", amount: -45, type: "expense", category: "Shopping", date: "2026-05-08" },
  { id: 10, desc: "Dividend", amount: 120, type: "income", category: "Investment", date: "2026-05-08" },
];

const monthlyData = [
  { month: "Dec", income: 4200, expenses: 2800 },
  { month: "Jan", income: 4500, expenses: 3100 },
  { month: "Feb", income: 4300, expenses: 2600 },
  { month: "Mar", income: 5100, expenses: 3400 },
  { month: "Apr", income: 4800, expenses: 2900 },
  { month: "May", income: 5420, expenses: 1585 },
];

const budgets = [
  { category: "Food", budget: 400, spent: 185 },
  { category: "Housing", budget: 1300, spent: 1200 },
  { category: "Entertainment", budget: 100, spent: 15 },
  { category: "Health", budget: 150, spent: 50 },
  { category: "Shopping", budget: 200, spent: 45 },
  { category: "Utilities", budget: 150, spent: 90 },
];

const categoryExpenses = [
  { name: "Housing", value: 1200 },
  { name: "Food", value: 185 },
  { name: "Utilities", value: 90 },
  { name: "Health", value: 50 },
  { name: "Shopping", value: 45 },
  { name: "Entertainment", value: 15 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#1a1a2e",
        border: "1px solid #00E5BE33",
        borderRadius: "12px",
        padding: "12px 16px",
        fontSize: "13px",
        color: "#e0e0e0"
      }}>
        <p style={{ margin: 0, fontWeight: 700, color: "#00E5BE", marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ margin: "2px 0", color: p.color }}>
            {p.name}: ${p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function FinanceDashboard() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeTab, setActiveTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ desc: "", amount: "", type: "expense", category: "Food" });
  const [filter, setFilter] = useState("all");
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimIn(true), 100);
  }, []);

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = Math.abs(transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0));
  const balance = totalIncome - totalExpenses;
  const savingsRate = ((balance / totalIncome) * 100).toFixed(1);

  const filteredTx = filter === "all" ? transactions : transactions.filter(t => t.type === filter);

  const addTransaction = () => {
    if (!form.desc || !form.amount) return;
    const newTx = {
      id: Date.now(),
      desc: form.desc,
      amount: form.type === "expense" ? -Math.abs(parseFloat(form.amount)) : Math.abs(parseFloat(form.amount)),
      type: form.type,
      category: form.category,
      date: new Date().toISOString().slice(0, 10),
    };
    setTransactions([newTx, ...transactions]);
    setForm({ desc: "", amount: "", type: "expense", category: "Food" });
    setShowModal(false);
  };

  const tabs = ["overview", "transactions", "budget"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d1a",
      fontFamily: "'DM Sans', sans-serif",
      color: "#e0e0e0",
      padding: "0",
      overflowX: "hidden"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d0d1a; }
        ::-webkit-scrollbar-thumb { background: #00E5BE44; border-radius: 3px; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px #00E5BE22; }
          50% { box-shadow: 0 0 40px #00E5BE44; }
        }
        .card { animation: fadeUp 0.5s ease forwards; opacity: 0; }
        .card:nth-child(1) { animation-delay: 0.1s; }
        .card:nth-child(2) { animation-delay: 0.2s; }
        .card:nth-child(3) { animation-delay: 0.3s; }
        .card:nth-child(4) { animation-delay: 0.4s; }
        .stat-card:hover { transform: translateY(-4px); transition: transform 0.2s ease; }
        .tx-row:hover { background: #ffffff08 !important; }
        .tab-btn:hover { color: #00E5BE !important; }
        .add-btn:hover { background: #00c9a7 !important; transform: scale(1.04); }
        .add-btn { transition: all 0.2s ease; }
        input, select { outline: none; }
        input:focus, select:focus { border-color: #00E5BE !important; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0d0d1a 0%, #12122a 100%)",
        borderBottom: "1px solid #ffffff0d",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(20px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, #00E5BE, #4D96FF)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18
          }}>💎</div>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>
              FinanceOS
            </div>
            <div style={{ fontSize: 11, color: "#ffffff44", marginTop: -2 }}>Personal Finance Dashboard</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 4, background: "#ffffff08", borderRadius: 12, padding: 4 }}>
          {tabs.map(tab => (
            <button
              key={tab}
              className="tab-btn"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "8px 18px",
                background: activeTab === tab ? "linear-gradient(135deg, #00E5BE22, #4D96FF22)" : "transparent",
                border: activeTab === tab ? "1px solid #00E5BE33" : "1px solid transparent",
                borderRadius: 9,
                color: activeTab === tab ? "#00E5BE" : "#ffffff66",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                textTransform: "capitalize"
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          className="add-btn"
          onClick={() => setShowModal(true)}
          style={{
            background: "#00E5BE",
            border: "none",
            borderRadius: 10,
            padding: "10px 20px",
            color: "#0d0d1a",
            fontWeight: 700,
            fontSize: 13,
            cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6
          }}
        >
          + Add Transaction
        </button>
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 1300, margin: "0 auto" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <>
            {/* Stat Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Total Balance", value: `$${balance.toLocaleString()}`, icon: "💰", color: "#00E5BE", change: "+12.4%" },
                { label: "Monthly Income", value: `$${totalIncome.toLocaleString()}`, icon: "📈", color: "#6BCB77", change: "+8.2%" },
                { label: "Monthly Expenses", value: `$${totalExpenses.toLocaleString()}`, icon: "📉", color: "#FF6B6B", change: "-3.1%" },
                { label: "Savings Rate", value: `${savingsRate}%`, icon: "🎯", color: "#FFD93D", change: "+5.3%" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="card stat-card"
                  style={{
                    background: "linear-gradient(135deg, #12122a, #1a1a35)",
                    border: `1px solid ${s.color}22`,
                    borderRadius: 16,
                    padding: 22,
                    cursor: "default"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 12, color: "#ffffff55", fontWeight: 500, marginBottom: 8 }}>{s.label}</div>
                      <div style={{ fontSize: 26, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: s.color }}>{s.value}</div>
                    </div>
                    <div style={{
                      width: 44, height: 44,
                      background: `${s.color}15`,
                      borderRadius: 12,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 20
                    }}>{s.icon}</div>
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: s.change.startsWith("+") ? "#6BCB77" : "#FF6B6B" }}>
                    {s.change} from last month
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 }}>
              {/* Area Chart */}
              <div className="card" style={{
                background: "linear-gradient(135deg, #12122a, #1a1a35)",
                border: "1px solid #ffffff0d",
                borderRadius: 16,
                padding: 24
              }}>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>Income vs Expenses</div>
                  <div style={{ fontSize: 12, color: "#ffffff44", marginTop: 2 }}>Last 6 months overview</div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00E5BE" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00E5BE" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill: "#ffffff44", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#ffffff44", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="income" name="Income" stroke="#00E5BE" strokeWidth={2.5} fill="url(#incomeGrad)" />
                    <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#FF6B6B" strokeWidth={2.5} fill="url(#expenseGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="card" style={{
                background: "linear-gradient(135deg, #12122a, #1a1a35)",
                border: "1px solid #ffffff0d",
                borderRadius: 16,
                padding: 24
              }}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>Spending Breakdown</div>
                  <div style={{ fontSize: 12, color: "#ffffff44", marginTop: 2 }}>By category</div>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={categoryExpenses} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                      {categoryExpenses.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `$${v}`} contentStyle={{ background: "#1a1a2e", border: "1px solid #ffffff22", borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", marginTop: 8 }}>
                  {categoryExpenses.map((c, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#ffffff88" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                      {c.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="card" style={{
              background: "linear-gradient(135deg, #12122a, #1a1a35)",
              border: "1px solid #ffffff0d",
              borderRadius: 16,
              padding: 24
            }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 16 }}>
                Recent Transactions
              </div>
              {transactions.slice(0, 5).map((tx, i) => (
                <div key={tx.id} className="tx-row" style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "12px 14px", borderRadius: 10, marginBottom: 4,
                  transition: "background 0.15s",
                  cursor: "default"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 38, height: 38,
                      background: tx.type === "income" ? "#6BCB7722" : "#FF6B6B22",
                      borderRadius: 10,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16
                    }}>
                      {tx.type === "income" ? "⬆️" : "⬇️"}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#e0e0e0" }}>{tx.desc}</div>
                      <div style={{ fontSize: 11, color: "#ffffff44" }}>{tx.category} · {tx.date}</div>
                    </div>
                  </div>
                  <div style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    color: tx.type === "income" ? "#6BCB77" : "#FF6B6B"
                  }}>
                    {tx.type === "income" ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === "transactions" && (
          <div className="card" style={{
            background: "linear-gradient(135deg, #12122a, #1a1a35)",
            border: "1px solid #ffffff0d",
            borderRadius: 16,
            padding: 24
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#fff" }}>
                All Transactions
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["all", "income", "expense"].map(f => (
                  <button key={f} onClick={() => setFilter(f)} style={{
                    padding: "6px 14px",
                    background: filter === f ? "#00E5BE22" : "#ffffff08",
                    border: `1px solid ${filter === f ? "#00E5BE44" : "transparent"}`,
                    borderRadius: 8, color: filter === f ? "#00E5BE" : "#ffffff66",
                    fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize"
                  }}>{f}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 8, padding: "8px 14px", fontSize: 11, color: "#ffffff33", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              <span>Description</span><span>Category</span><span>Date</span><span>Type</span><span>Amount</span>
            </div>
            {filteredTx.map((tx) => (
              <div key={tx.id} className="tx-row" style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto",
                gap: 8, padding: "13px 14px", borderRadius: 10, marginBottom: 3,
                alignItems: "center", transition: "background 0.15s", cursor: "default"
              }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{tx.desc}</span>
                <span style={{ fontSize: 12, color: "#ffffff66" }}>{tx.category}</span>
                <span style={{ fontSize: 12, color: "#ffffff44" }}>{tx.date}</span>
                <span style={{
                  fontSize: 11, fontWeight: 600,
                  color: tx.type === "income" ? "#6BCB77" : "#FF6B6B",
                  background: tx.type === "income" ? "#6BCB7715" : "#FF6B6B15",
                  padding: "3px 10px", borderRadius: 20, width: "fit-content", textTransform: "capitalize"
                }}>{tx.type}</span>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
                  color: tx.type === "income" ? "#6BCB77" : "#FF6B6B"
                }}>
                  {tx.type === "income" ? "+" : "-"}${Math.abs(tx.amount).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* BUDGET TAB */}
        {activeTab === "budget" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              <div className="card" style={{
                background: "linear-gradient(135deg, #12122a, #1a1a35)",
                border: "1px solid #ffffff0d",
                borderRadius: 16, padding: 24
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 20 }}>
                  Budget Progress
                </div>
                {budgets.map((b, i) => {
                  const pct = Math.min((b.spent / b.budget) * 100, 100);
                  const color = pct > 85 ? "#FF6B6B" : pct > 60 ? "#FFD93D" : "#00E5BE";
                  return (
                    <div key={i} style={{ marginBottom: 18 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{b.category}</span>
                        <span style={{ fontSize: 12, color: "#ffffff66" }}>${b.spent} / ${b.budget}</span>
                      </div>
                      <div style={{ height: 8, background: "#ffffff0d", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", width: `${pct}%`,
                          background: `linear-gradient(90deg, ${color}88, ${color})`,
                          borderRadius: 4,
                          transition: "width 0.8s ease"
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="card" style={{
                background: "linear-gradient(135deg, #12122a, #1a1a35)",
                border: "1px solid #ffffff0d",
                borderRadius: 16, padding: 24
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 16 }}>
                  Budget vs Spent
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={budgets} barGap={4}>
                    <XAxis dataKey="category" tick={{ fill: "#ffffff44", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#ffffff44", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="budget" name="Budget" fill="#4D96FF33" radius={[4, 4, 0, 0]} stroke="#4D96FF" strokeWidth={1} />
                    <Bar dataKey="spent" name="Spent" fill="#00E5BE" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[
                { label: "Total Budget", value: `$${budgets.reduce((s, b) => s + b.budget, 0).toLocaleString()}`, icon: "📋", color: "#4D96FF" },
                { label: "Total Spent", value: `$${budgets.reduce((s, b) => s + b.spent, 0).toLocaleString()}`, icon: "💳", color: "#FF6B6B" },
                { label: "Remaining", value: `$${(budgets.reduce((s, b) => s + b.budget, 0) - budgets.reduce((s, b) => s + b.spent, 0)).toLocaleString()}`, icon: "✅", color: "#6BCB77" },
              ].map((s, i) => (
                <div key={i} className="card stat-card" style={{
                  background: "linear-gradient(135deg, #12122a, #1a1a35)",
                  border: `1px solid ${s.color}22`,
                  borderRadius: 16, padding: 22, cursor: "default"
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: 12, color: "#ffffff55", marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0,
          background: "#00000088",
          backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 999
        }} onClick={() => setShowModal(false)}>
          <div style={{
            background: "linear-gradient(135deg, #12122a, #1a1a35)",
            border: "1px solid #00E5BE33",
            borderRadius: 20,
            padding: 32,
            width: 420,
            animation: "fadeUp 0.3s ease"
          }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 24 }}>
              Add Transaction
            </div>

            {[
              { label: "Description", key: "desc", type: "text", placeholder: "e.g. Netflix subscription" },
              { label: "Amount ($)", key: "amount", type: "number", placeholder: "0.00" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, color: "#ffffff66", fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{
                    width: "100%", padding: "11px 14px",
                    background: "#ffffff08", border: "1px solid #ffffff15",
                    borderRadius: 10, color: "#e0e0e0", fontSize: 14,
                    transition: "border-color 0.2s"
                  }}
                />
              </div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
              <div>
                <label style={{ fontSize: 12, color: "#ffffff66", fontWeight: 600, display: "block", marginBottom: 6 }}>Type</label>
                <select
                  value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}
                  style={{
                    width: "100%", padding: "11px 14px",
                    background: "#ffffff08", border: "1px solid #ffffff15",
                    borderRadius: 10, color: "#e0e0e0", fontSize: 14
                  }}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#ffffff66", fontWeight: 600, display: "block", marginBottom: 6 }}>Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  style={{
                    width: "100%", padding: "11px 14px",
                    background: "#ffffff08", border: "1px solid #ffffff15",
                    borderRadius: 10, color: "#e0e0e0", fontSize: 14
                  }}
                >
                  {["Food", "Housing", "Entertainment", "Health", "Shopping", "Utilities", "Work", "Investment", "Other"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: "12px", background: "#ffffff08",
                border: "1px solid #ffffff15", borderRadius: 10,
                color: "#ffffff66", fontSize: 14, fontWeight: 600, cursor: "pointer"
              }}>Cancel</button>
              <button onClick={addTransaction} className="add-btn" style={{
                flex: 2, padding: "12px", background: "#00E5BE",
                border: "none", borderRadius: 10,
                color: "#0d0d1a", fontSize: 14, fontWeight: 700, cursor: "pointer"
              }}>Add Transaction</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
