import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, HelpCircle, ChevronDown, Plus, Users, Receipt, FileText, Mail, Calendar, X } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';

export default function TopBar({ activeTitle, onSelectTab, onOpenNewBooking }) {
  const { owner, clients, enquiries, invoices, proposals, calendarEvents, notifications, markAllNotificationsRead, showToast } = useStudio();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const searchInputRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const searchResults = q
    ? [
        ...clients
          .filter((c) => c.couple.toLowerCase().includes(q) || c.bookingId.toLowerCase().includes(q) || c.city.toLowerCase().includes(q))
          .map((c) => ({ id: c.id, title: c.couple, sub: `${c.bookingId} · ${c.city} · ${c.weddingDate}`, tab: 'clients', icon: Users, badge: 'Client' })),
        ...enquiries
          .filter((e) => e.couple.toLowerCase().includes(q) || e.city.toLowerCase().includes(q))
          .map((e) => ({ id: e.id, title: e.couple, sub: `${e.id} · ${e.stage} · ${e.budget}`, tab: 'enquiries', icon: Mail, badge: 'Enquiry' })),
        ...invoices
          .filter((i) => i.client.toLowerCase().includes(q) || i.id.toLowerCase().includes(q))
          .map((i) => ({ id: i.id, title: `${i.id} — ${i.client}`, sub: `${i.amount} · ${i.status}`, tab: 'invoices', icon: Receipt, badge: 'Invoice' })),
        ...proposals
          .filter((p) => p.couple.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
          .map((p) => ({ id: p.id, title: `${p.id} — ${p.couple}`, sub: p.location, tab: 'quotations', icon: FileText, badge: 'Quote' })),
        ...calendarEvents
          .filter((ev) => ev.title.toLowerCase().includes(q) || ev.venue.toLowerCase().includes(q))
          .map((ev, idx) => ({ id: `ev-${idx}`, title: ev.title, sub: `${ev.date} · ${ev.venue}`, tab: 'calendar', icon: Calendar, badge: 'Event' })),
      ].slice(0, 8)
    : [];

  return (
    <header className="h-[76px] bg-surface border-b border-border-luxury px-8 flex items-center justify-between sticky top-0 z-20 print:hidden">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[13px]">
        <span className="text-warm-grey">Workspace</span>
        <span className="text-border-luxury font-light">/</span>
        <span className="font-medium text-charcoal capitalize">{activeTitle}</span>
      </div>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-[420px] mx-8 relative">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-warm-grey absolute left-3.5 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clients, bookings, invoices…"
            className="w-full bg-ivory border border-border-luxury rounded-lg pl-9 pr-16 py-2 text-[13px] text-charcoal placeholder:text-warm-grey/80 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 p-0.5 text-warm-grey hover:text-charcoal"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="absolute right-2.5 flex items-center bg-surface border border-border-luxury px-1.5 py-0.5 rounded text-[10px] text-warm-grey font-mono">
              ⌘ K
            </div>
          )}
        </div>

        {/* Search Dropdown */}
        {searchFocused && q && (
          <div className="absolute left-0 right-0 mt-2 bg-surface border border-border-luxury rounded-xl shadow-2xl overflow-hidden z-40">
            {searchResults.length > 0 ? (
              <div className="divide-y divide-border-luxury/60 max-h-80 overflow-y-auto">
                {searchResults.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={`${item.badge}-${item.id}`}
                      onMouseDown={() => {
                        onSelectTab(item.tab);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-ivory text-left transition-colors"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <Icon className="w-4 h-4 text-gold shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-charcoal truncate">{item.title}</div>
                          <div className="text-[11px] text-warm-grey truncate">{item.sub}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-ivory border border-border-luxury text-warm-grey ml-2 shrink-0">
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 text-center text-[12px] text-warm-grey">
                No matches for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Actions, Notifications & Profile */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onOpenNewBooking}
          className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white text-[12px] font-medium px-3.5 py-2 rounded-md transition-colors shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Booking</span>
        </button>

        {/* Notifications & Help */}
        <div className="flex items-center space-x-1 text-warm-grey relative" ref={notifRef}>
          <button
            onClick={() => showToast('Press ⌘K (or Ctrl+K) anytime to search across all studio records.', 'info')}
            className="p-2 hover:text-charcoal hover:bg-ivory rounded-md transition-colors"
            title="Shortcut & Tips"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowNotif((prev) => !prev)}
            className="p-2 hover:text-charcoal hover:bg-ivory rounded-md transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="w-2 h-2 bg-coral rounded-full absolute top-1.5 right-1.5 border border-surface"></span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 top-11 w-80 bg-surface border border-border-luxury rounded-xl shadow-2xl overflow-hidden z-40">
              <div className="px-4 py-3 border-b border-border-luxury flex items-center justify-between bg-ivory/60">
                <span className="text-[12px] font-semibold text-charcoal">
                  Studio Alerts ({unreadCount} unread)
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-medium text-gold-dark hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-border-luxury/60 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => {
                      onSelectTab(n.targetTab);
                      setShowNotif(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-ivory transition-colors flex items-start space-x-2.5 ${
                      n.unread ? 'bg-gold-light/20' : ''
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? 'bg-gold' : 'bg-border-luxury'}`} />
                    <div>
                      <div className="text-[12px] font-medium text-charcoal leading-snug">{n.title}</div>
                      <div className="text-[10px] text-warm-grey mt-0.5">{n.time}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-border-luxury"></div>

        {/* User Workspace Info */}
        <button
          onClick={() => onSelectTab('settings')}
          className="flex items-center space-x-2.5 pl-1 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="text-right">
            <div className="text-[12px] font-semibold text-charcoal leading-tight">{owner.name}</div>
            <div className="text-[10px] text-warm-grey">Owner workspace</div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-warm-grey" />
        </button>
      </div>
    </header>
  );
}
