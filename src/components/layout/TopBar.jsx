import React from 'react';
import { Search, Bell, HelpCircle, ChevronDown, Plus } from 'lucide-react';
import { studioOwner } from '../../data/mockData';

export default function TopBar({ activeTitle, onQuickAdd }) {
  return (
    <header className="h-[76px] bg-surface border-b border-border-luxury px-8 flex items-center justify-between sticky top-0 z-20 print:hidden">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[13px]">
        <span className="text-warm-grey">Workspace</span>
        <span className="text-border-luxury font-light">/</span>
        <span className="font-medium text-charcoal capitalize">{activeTitle}</span>
      </div>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-[420px] mx-8">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-warm-grey absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search clients, bookings, invoices…"
            className="w-full bg-ivory border border-border-luxury rounded-lg pl-9 pr-14 py-2 text-[13px] text-charcoal placeholder:text-warm-grey/80 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
          />
          <div className="absolute right-2.5 flex items-center bg-surface border border-border-luxury px-1.5 py-0.5 rounded text-[10px] text-warm-grey font-mono">
            ⌘ K
          </div>
        </div>
      </div>

      {/* Right: Actions, Notifications & Profile */}
      <div className="flex items-center space-x-4">
        {/* Quick Add CTA */}
        {onQuickAdd && (
          <button 
            onClick={onQuickAdd}
            className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white text-[12px] font-medium px-3.5 py-2 rounded-md transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Booking</span>
          </button>
        )}

        {/* Notifications & Help */}
        <div className="flex items-center space-x-1 text-warm-grey">
          <button className="p-2 hover:text-charcoal hover:bg-ivory rounded-md transition-colors" title="Help">
            <HelpCircle className="w-4 h-4" />
          </button>
          
          <button className="p-2 hover:text-charcoal hover:bg-ivory rounded-md transition-colors relative" title="Notifications">
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 bg-coral rounded-full absolute top-1.5 right-1.5 border border-surface"></span>
          </button>
        </div>

        <div className="h-6 w-px bg-border-luxury"></div>

        {/* User Workspace Info */}
        <div className="flex items-center space-x-2.5 pl-1 cursor-pointer">
          <div className="text-right">
            <div className="text-[12px] font-semibold text-charcoal leading-tight">{studioOwner.name}</div>
            <div className="text-[10px] text-warm-grey">Owner workspace</div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-warm-grey" />
        </div>
      </div>
    </header>
  );
}
