import React, { useState } from 'react';
import {
  Download,
  Plus,
  Printer,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { formatINR, parseINR, exportToCSV } from '../utils/formatters';
import Modal from '../components/ui/Modal';

export default function Invoices() {
  const { invoices, clients, owner, addInvoice, markInvoicePaid, showToast } = useStudio();
  const [selectedInvId, setSelectedInvId] = useState(invoices[3]?.id || invoices[0]?.id);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [form, setForm] = useState({
    client: clients[0]?.couple || '',
    bookingId: clients[0]?.bookingId || 'BK-0261',
    amount: '70000',
    type: '25% Milestone Payment',
    dueDate: '10 Dec 2026',
    status: 'Pending',
  });

  const selectedInv = invoices.find((i) => i.id === selectedInvId) || invoices[0];

  const paidTotal = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + parseINR(i.amount), 0);
  const outstandingTotal = invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + parseINR(i.amount), 0);
  const overdueInvoices = invoices.filter((i) => i.status === 'Overdue');
  const overdueTotal = overdueInvoices.reduce((s, i) => s + parseINR(i.amount), 0);

  const handleExport = () => {
    exportToCSV('shootatsight-invoices.csv', invoices);
    showToast(`Exported ${invoices.length} invoices to CSV`);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!form.client.trim()) return;
    addInvoice(form);
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">
            GOOD WORK. CLEAR PAYMENTS.
          </div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">
            Invoices
          </h1>
          <p className="text-[14px] text-warm-grey mt-0.5">
            Know what’s paid, what’s due, and what needs a gentle reminder.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExport}
            className="flex items-center space-x-1.5 bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-warm-grey" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Create invoice</span>
          </button>
        </div>
      </div>

      {/* 2. Live Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Collected on invoices</div>
          <div className="text-[28px] font-bold text-charcoal tracking-tight my-1.5">{formatINR(paidTotal)}</div>
          <div className="text-[12px] text-sage font-medium">
            {invoices.filter((i) => i.status === 'Paid').length} invoices cleared
          </div>
        </div>

        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Outstanding balance</div>
          <div className="text-[28px] font-bold text-charcoal tracking-tight my-1.5">{formatINR(outstandingTotal)}</div>
          <div className="text-[12px] text-warm-grey">
            {invoices.filter((i) => i.status !== 'Paid').length} awaiting settlement
          </div>
        </div>

        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Overdue balance</div>
          <div className="text-[28px] font-bold text-coral tracking-tight my-1.5">{formatINR(overdueTotal)}</div>
          <div className="text-[12px] text-coral font-medium">
            {overdueInvoices.length} invoice{overdueInvoices.length === 1 ? '' : 's'} requiring gentle reminder
          </div>
        </div>
      </div>

      {/* 3. Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] font-semibold text-charcoal pb-3 border-b border-border-luxury">
            Invoice Records
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left mt-2">
              <thead>
                <tr className="border-b border-border-luxury text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                  <th className="py-2.5 px-3">INVOICE #</th>
                  <th className="py-2.5 px-3">CLIENT</th>
                  <th className="py-2.5 px-3">DUE DATE</th>
                  <th className="py-2.5 px-3 text-right">AMOUNT</th>
                  <th className="py-2.5 px-3 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-luxury/50 text-[13px]">
                {invoices.map((inv) => {
                  const isSelected = selectedInv?.id === inv.id;
                  return (
                    <tr
                      key={inv.id}
                      onClick={() => setSelectedInvId(inv.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-gold-light/40 border-l-2 border-gold' : 'hover:bg-ivory/60'
                      }`}
                    >
                      <td className="py-3.5 px-3 font-mono font-medium text-charcoal">{inv.id}</td>
                      <td className="py-3.5 px-3">
                        <div className="font-semibold text-charcoal">{inv.client}</div>
                        <div className="text-[11px] text-warm-grey">{inv.type}</div>
                      </td>
                      <td className="py-3.5 px-3 text-warm-grey">{inv.dueDate}</td>
                      <td className="py-3.5 px-3 text-right font-bold text-charcoal">{inv.amount}</td>
                      <td className="py-3.5 px-3 text-right">
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                            inv.status === 'Paid'
                              ? 'bg-sage-light text-sage border border-sage/20'
                              : inv.status === 'Overdue'
                              ? 'bg-coral-light text-coral border border-coral/20'
                              : 'bg-amber-light text-amber border border-amber/20'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Selected Invoice Detail */}
        {selectedInv && (
          <div className="lg:col-span-4 bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-bold text-charcoal bg-ivory px-2 py-0.5 rounded border border-border-luxury">
                  {selectedInv.id}
                </span>
                <span
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    selectedInv.status === 'Paid'
                      ? 'bg-sage-light text-sage border border-sage/20'
                      : selectedInv.status === 'Overdue'
                      ? 'bg-coral-light text-coral border border-coral/20'
                      : 'bg-amber-light text-amber border border-amber/20'
                  }`}
                >
                  {selectedInv.status}
                </span>
              </div>

              <h3 className="font-serif text-[22px] font-medium text-charcoal mt-2">{selectedInv.client}</h3>
              <p className="text-[12px] text-warm-grey">{selectedInv.type}</p>
            </div>

            <div className="p-4 bg-ivory rounded-lg border border-border-luxury space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                {selectedInv.status === 'Paid' ? 'Amount Settled' : 'Amount Due'}
              </div>
              <div className="text-[28px] font-bold text-charcoal tracking-tight">{selectedInv.amount}</div>
              <div className="text-[11px] text-warm-grey">
                Due by: <span className="font-semibold text-charcoal">{selectedInv.dueDate}</span>
              </div>
            </div>

            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between py-1 border-b border-border-luxury/60">
                <span className="text-warm-grey">Invoice Date</span>
                <span className="font-medium text-charcoal">{selectedInv.issueDate}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border-luxury/60">
                <span className="text-warm-grey">Payment Method</span>
                <span className="font-medium text-charcoal">{selectedInv.method}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-warm-grey">GSTIN</span>
                <span className="font-medium text-charcoal font-mono">{owner.gstin}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              {selectedInv.status !== 'Paid' && (
                <button
                  onClick={() => markInvoicePaid(selectedInv.id, 'UPI / Bank Transfer')}
                  className="w-full flex items-center justify-center space-x-1.5 py-2.5 bg-gold hover:bg-gold-hover text-white font-medium text-[13px] rounded-md transition-colors shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark as Paid</span>
                </button>
              )}

              <button
                onClick={() => {
                  const msg = `Hello ${selectedInv.client}, this is ${owner.name} from Shoot @ Sight. A gentle reminder regarding invoice ${selectedInv.id} for ${selectedInv.amount} due on ${selectedInv.dueDate}.`;
                  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
                }}
                className="w-full flex items-center justify-center space-x-1.5 py-2.5 bg-sage-light hover:bg-sage/20 text-sage font-medium text-[13px] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send WhatsApp Reminder</span>
              </button>

              <button
                onClick={() => window.print()}
                className="w-full flex items-center justify-center space-x-1.5 py-2.5 bg-surface hover:bg-ivory border border-border-luxury text-charcoal font-medium text-[13px] rounded-md transition-colors"
              >
                <Printer className="w-4 h-4 text-warm-grey" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create Invoice Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Invoice"
        subtitle="Generate a milestone invoice linked to a couple booking."
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Select Couple *</label>
            <select
              value={form.client}
              onChange={(e) => {
                const c = clients.find((cl) => cl.couple === e.target.value);
                setForm({
                  ...form,
                  client: e.target.value,
                  bookingId: c?.bookingId || 'BK-0261',
                });
              }}
              className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.couple}>
                  {c.couple} ({c.bookingId})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Amount (₹) *</label>
              <input
                required
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Due Date</label>
              <input
                type="text"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Milestone Description</label>
              <input
                type="text"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Initial Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]"
              >
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">
              Issue Invoice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
