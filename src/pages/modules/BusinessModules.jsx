import React, { useState } from 'react';
import { Download, Plus, Check, Printer, RotateCcw, Save } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { exportToCSV, formatINR, parseINR } from '../../utils/formatters';
import Modal from '../../components/ui/Modal';

export function FinanceModule({ onNavigate }) {
  const { invoices, expenses, clients } = useStudio();
  const totalRevenue = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + parseINR(i.amount), 0) + 480000;
  const totalExpenses = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;
  const margin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : '0.0';
  const receivables = clients.reduce((s, c) => s + parseINR(c.balance), 0);

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">CLEAR NUMBERS. PEACE OF MIND.</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Finance</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">A holistic pulse on studio income, cash flow, and healthy margins.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => onNavigate('expenses')} className="bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory">
            View Expenses
          </button>
          <button onClick={() => onNavigate('invoices')} className="bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs">
            Manage Invoices
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Realized Revenue</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">{formatINR(totalRevenue)}</div>
          <div className="text-[12px] text-sage font-medium">Cash collected across milestones</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Net Profit Margin</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">{margin}%</div>
          <div className="text-[12px] text-warm-grey">Net: {formatINR(netProfit)} after {formatINR(totalExpenses)} expenses</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Total Receivables</div>
          <div className="text-[28px] font-bold text-amber my-1.5">{formatINR(receivables)}</div>
          <div className="text-[12px] text-warm-grey">Pending couple balances</div>
        </div>
      </div>

      <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
        <h3 className="font-serif text-[20px] font-medium text-charcoal pb-3 border-b border-border-luxury">Recent Cash-Flow Ledger</h3>
        <div className="divide-y divide-border-luxury/50 text-[13px]">
          {invoices.map((inv) => (
            <div key={inv.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] bg-ivory px-2 py-0.5 rounded border border-border-luxury mr-2">{inv.id}</span>
                <span className="font-semibold text-charcoal">{inv.client}</span>
                <span className="text-warm-grey text-[12px] ml-2">· {inv.type}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-bold text-sage">+{inv.amount}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-sage-light text-sage' : 'bg-coral-light text-coral'}`}>{inv.status}</span>
              </div>
            </div>
          ))}
          {expenses.slice(0, 4).map((exp) => (
            <div key={exp.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] bg-ivory px-2 py-0.5 rounded border border-border-luxury mr-2">{exp.id}</span>
                <span className="font-semibold text-charcoal">{exp.title}</span>
                <span className="text-warm-grey text-[12px] ml-2">· {exp.category}</span>
              </div>
              <span className="font-bold text-coral">-{formatINR(exp.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExpensesModule() {
  const { expenses, addExpense, showToast } = useStudio();
  const [catFilter, setCatFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Crew Payout', amount: '25000', bookingId: 'BK-0261', date: '27 Nov 2026' });

  const categories = ['All', 'Crew Payout', 'Album & Print', 'Equipment', 'Travel & Stay', 'Studio Ops'];
  const filtered = catFilter === 'All' ? expenses : expenses.filter((e) => e.category === catFilter);
  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addExpense(form);
    setShowModal(false);
    setForm({ title: '', category: 'Crew Payout', amount: '25000', bookingId: 'BK-0261', date: '27 Nov 2026' });
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">RESPONSIBLE STUDIO OPERATIONS</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Expenses</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Equipment, travel, album printing labs, and creative crew pay.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              exportToCSV('shootatsight-expenses.csv', filtered);
              showToast(`Exported ${filtered.length} expenses`);
            }}
            className="flex items-center space-x-1.5 bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory"
          >
            <Download className="w-3.5 h-3.5 text-warm-grey" />
            <span>Export CSV</span>
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs">
            <Plus className="w-4 h-4" />
            <span>Add expense</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Total recorded expenses</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">{formatINR(total)}</div>
          <div className="text-[12px] text-warm-grey">{expenses.length} line items</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Crew payouts</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">
            {formatINR(expenses.filter((e) => e.category === 'Crew Payout').reduce((s, e) => s + e.amount, 0))}
          </div>
          <div className="text-[12px] text-warm-grey">Shooters, drone & editors</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Album & gear</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">
            {formatINR(expenses.filter((e) => e.category === 'Album & Print' || e.category === 'Equipment').reduce((s, e) => s + e.amount, 0))}
          </div>
          <div className="text-[12px] text-warm-grey">Print labs & rentals</div>
        </div>
      </div>

      <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-4">
        <div className="flex flex-wrap gap-2 border-b border-border-luxury pb-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium ${catFilter === c ? 'bg-charcoal text-white' : 'bg-ivory text-warm-grey hover:text-charcoal'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border-luxury text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                <th className="py-2.5 px-3">EXPENSE</th>
                <th className="py-2.5 px-3">CATEGORY</th>
                <th className="py-2.5 px-3">BOOKING</th>
                <th className="py-2.5 px-3">DATE</th>
                <th className="py-2.5 px-3 text-right">AMOUNT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury/50 text-[13px]">
              {filtered.map((exp) => (
                <tr key={exp.id} className="hover:bg-ivory/60">
                  <td className="py-3 px-3 font-semibold text-charcoal">{exp.title}</td>
                  <td className="py-3 px-3"><span className="text-[12px] bg-ivory px-2 py-0.5 rounded border border-border-luxury">{exp.category}</span></td>
                  <td className="py-3 px-3 font-mono text-[12px] text-warm-grey">{exp.bookingId}</td>
                  <td className="py-3 px-3 text-warm-grey">{exp.date}</td>
                  <td className="py-3 px-3 text-right font-bold text-charcoal">{formatINR(exp.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Studio Expense" subtitle="Log crew, lab, travel, or equipment costs.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Description *</label>
            <input required type="text" placeholder="e.g. Album Print Lab Order" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]">
                {categories.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Amount (₹) *</label>
              <input required type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">Save Expense</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AnalyticsModule() {
  const { clients, enquiries } = useStudio();
  const totalVal = clients.reduce((s, c) => s + parseINR(c.value), 0);
  const avgVal = Math.round(totalVal / Math.max(1, clients.length));

  const pkgCounts = ['Essential', 'Signature', 'Heirloom'].map((name) => ({
    name,
    count: clients.filter((c) => c.package === name).length,
  }));

  const sourceCounts = ['Instagram', 'Referral', 'Website', 'WedMeGood'].map((src) => ({
    src,
    count: enquiries.filter((e) => e.source === src).length,
  }));

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">PATTERNS OF GROWTH & ARTISTRY</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Analytics & Reports</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Understand how your luxury studio performs across seasons.</p>
        </div>
        <button onClick={() => window.print()} className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs">
          <Printer className="w-4 h-4" />
          <span>Export PDF report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Average booking value</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">{formatINR(avgVal)}</div>
          <div className="text-[12px] text-warm-grey">Across {clients.length} active bookings</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Peak wedding season</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">Nov – Dec</div>
          <div className="text-[12px] text-warm-grey">Highest multi-day ceremony density</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Client satisfaction</div>
          <div className="text-[28px] font-bold text-charcoal my-1.5">4.98 / 5.0</div>
          <div className="text-[12px] text-sage font-medium">Across 48 couple reviews</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-6 shadow-subtle space-y-4">
          <h3 className="font-serif text-[20px] font-medium text-charcoal">Package Mix</h3>
          <div className="space-y-3">
            {pkgCounts.map((p) => {
              const pct = Math.round((p.count / Math.max(1, clients.length)) * 100);
              return (
                <div key={p.name} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-medium text-charcoal">{p.name}</span>
                    <span className="text-warm-grey">{p.count} couples ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-ivory rounded-full overflow-hidden border border-border-luxury">
                    <div className="bg-gold h-full rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface border border-border-luxury rounded-[10px] p-6 shadow-subtle space-y-4">
          <h3 className="font-serif text-[20px] font-medium text-charcoal">Lead Sources</h3>
          <div className="space-y-3">
            {sourceCounts.map((s) => {
              const pct = Math.round((s.count / Math.max(1, enquiries.length)) * 100);
              return (
                <div key={s.src} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-medium text-charcoal">{s.src}</span>
                    <span className="text-warm-grey">{s.count} enquiries ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-ivory rounded-full overflow-hidden border border-border-luxury">
                    <div className="bg-sage h-full rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TasksModule() {
  const { tasks, toggleTask, addTask, crewMembers, updateCrewStatus } = useStudio();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', subtitle: '', assignee: 'Vikram Menon', due: 'Tomorrow' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addTask(form);
    setShowModal(false);
    setForm({ title: '', subtitle: '', assignee: 'Vikram Menon', due: 'Tomorrow' });
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">CREW, CAMERAS, AND DELIVERABLES</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Tasks & Team</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Shooters, cinematographers, colorists, and album editors.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs">
          <Plus className="w-4 h-4" />
          <span>Assign crew task</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-3">
          <h3 className="font-serif text-[20px] font-medium text-charcoal pb-2 border-b border-border-luxury">
            Studio Task Queue ({tasks.filter((t) => !t.done).length} pending)
          </h3>
          {tasks.map((t) => (
            <div
              key={t.id}
              onClick={() => toggleTask(t.id)}
              className={`flex items-start space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                t.done ? 'bg-ivory/50 border-border-luxury/50 opacity-60' : 'bg-ivory border-border-luxury hover:border-gold/50'
              }`}
            >
              <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border shrink-0 ${t.done ? 'bg-gold border-gold text-white' : 'border-warm-grey/50 bg-white'}`}>
                {t.done && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <div className="flex-1">
                <div className={`text-[13px] font-medium text-charcoal ${t.done ? 'line-through text-warm-grey' : ''}`}>{t.title}</div>
                <div className="text-[11px] text-warm-grey mt-0.5">{t.subtitle} · Assigned to {t.assignee || 'Pavithra'}</div>
              </div>
              <span className="text-[11px] text-warm-grey font-mono">{t.due || 'Today'}</span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-3">
          <h3 className="font-serif text-[20px] font-medium text-charcoal pb-2 border-b border-border-luxury">
            Creative Crew Roster ({crewMembers.length})
          </h3>
          <div className="divide-y divide-border-luxury/60">
            {crewMembers.map((m) => (
              <div key={m.id} className="py-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-charcoal">{m.name}</div>
                  <div className="text-[11px] text-warm-grey">{m.role} · {m.type}</div>
                </div>
                <select
                  value={m.status}
                  onChange={(e) => updateCrewStatus(m.id, e.target.value)}
                  className="bg-ivory border border-border-luxury rounded px-2 py-1 text-[11px] font-medium text-charcoal"
                >
                  <option>Available</option>
                  <option>On Shoot</option>
                  <option>Editing</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Assign Crew Task" subtitle="Add a post-production or shoot preparation task.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Task Title *</label>
            <input required type="text" placeholder="e.g. Deliver teaser cut for Aarav & Meera" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Assignee</label>
              <select value={form.assignee} onChange={(e) => setForm({ ...form, assignee: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]">
                <option>Pavithra</option>
                {crewMembers.map((m) => <option key={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Due</label>
              <input type="text" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">Assign Task</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function SettingsModule() {
  const { owner, settings, updateOwner, updateSettings, resetDemoData } = useStudio();
  const [ownerForm, setOwnerForm] = useState(owner);
  const [gstRate, setGstRate] = useState(settings.gstRate);
  const [paymentSplit, setPaymentSplit] = useState(settings.paymentSplit);

  const handleSave = (e) => {
    e.preventDefault();
    updateOwner(ownerForm);
    updateSettings({ gstRate: Number(gstRate), paymentSplit });
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1000px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">STUDIO PREFERENCES & CONFIGURATIONS</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Settings</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Studio branding, GST rules, standard terms, and pricing packages.</p>
        </div>
        <button
          onClick={resetDemoData}
          className="flex items-center space-x-1.5 bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-coral hover:bg-coral-light"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-surface border border-border-luxury rounded-[10px] p-6 shadow-subtle space-y-5">
        <h3 className="font-serif text-[22px] font-medium text-charcoal pb-2 border-b border-border-luxury">Studio Profile & Tax Rules</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Owner Name</label>
            <input type="text" value={ownerForm.name} onChange={(e) => setOwnerForm({ ...ownerForm, name: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Studio Name</label>
            <input type="text" value={ownerForm.studioName} onChange={(e) => setOwnerForm({ ...ownerForm, studioName: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">GSTIN</label>
            <input type="text" value={ownerForm.gstin} onChange={(e) => setOwnerForm({ ...ownerForm, gstin: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] font-mono" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">City</label>
            <input type="text" value={ownerForm.city} onChange={(e) => setOwnerForm({ ...ownerForm, city: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">GST Rate (%)</label>
            <input type="number" value={gstRate} onChange={(e) => setGstRate(e.target.value)} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Default Payment Split</label>
            <input type="text" value={paymentSplit} onChange={(e) => setPaymentSplit(e.target.value)} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
        </div>

        <div className="pt-3 border-t border-border-luxury">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-warm-grey mb-3">Active Wedding Packages</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {settings.packages.map((p) => (
              <div key={p.name} className="p-3.5 rounded-lg bg-ivory border border-border-luxury">
                <div className="font-serif text-[18px] font-semibold text-charcoal">{p.name}</div>
                <div className="text-[15px] font-bold text-gold-dark mt-0.5">{formatINR(p.price)}</div>
                <div className="text-[11px] text-warm-grey mt-1">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-border-luxury">
          <button type="submit" className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-5 py-2.5 rounded-md text-[13px] font-medium shadow-xs">
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
