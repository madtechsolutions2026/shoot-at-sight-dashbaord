import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Mail, 
  FileText, 
  Bookmark, 
  Sparkles, 
  Calendar, 
  IndianRupee, 
  Receipt, 
  CreditCard, 
  TrendingUp, 
  CheckSquare, 
  Settings,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { studioOwner } from '../../data/mockData';

const navSections = [
  {
    title: "WORKSPACE",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "clients", label: "Clients", icon: Users },
      { id: "enquiries", label: "Enquiries", icon: Mail, badge: "06" },
      { id: "quotations", label: "Quotations", icon: FileText },
      { id: "bookings", label: "Bookings", icon: Bookmark },
      { id: "events", label: "Events", icon: Sparkles },
      { id: "calendar", label: "Calendar", icon: Calendar },
    ]
  },
  {
    title: "BUSINESS",
    items: [
      { id: "finance", label: "Finance", icon: IndianRupee },
      { id: "invoices", label: "Invoices", icon: Receipt },
      { id: "expenses", label: "Expenses", icon: CreditCard },
      { id: "analytics", label: "Analytics", icon: TrendingUp },
    ]
  },
  {
    title: "STUDIO",
    items: [
      { id: "tasks", label: "Tasks & Team", icon: CheckSquare },
      { id: "settings", label: "Settings", icon: Settings },
    ]
  }
];

export default function Sidebar({ activeTab, onSelectTab }) {
  return (
    <aside className="w-[216px] min-w-[216px] h-screen bg-surface border-r border-border-luxury flex flex-col justify-between select-none fixed left-0 top-0 z-30 overflow-y-auto print:hidden">
      <div>
        {/* Brand Header */}
        <div className="pt-5 pb-3 px-4 text-center border-b border-border-luxury/60">
          <div className="flex flex-col items-center">
            {/* Official Logo */}
            <img 
              src="/shootatsight_logo.webp" 
              alt="Shoot @ Sight Weddings" 
              className="h-12 w-auto object-contain mx-auto" 
            />
            <div className="text-[9px] tracking-[0.25em] uppercase font-sans font-semibold text-gold mt-1">
              BUSINESS SUITE
            </div>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="px-3 py-4 space-y-5">
          {navSections.map((section) => (
            <div key={section.title}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold tracking-wider text-warm-grey/70 uppercase">
                {section.title}
              </div>
              <nav className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelectTab(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] font-medium transition-colors ${
                        isActive
                          ? "bg-gold-light text-charcoal font-semibold shadow-xs"
                          : "text-warm-grey hover:text-charcoal hover:bg-ivory"
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? "text-gold-dark" : "text-warm-grey"}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          isActive 
                            ? "bg-gold text-white" 
                            : "bg-border-luxury text-warm-grey"
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Area: Help & Profile */}
      <div className="p-3 border-t border-border-luxury/70 space-y-3 bg-surface">
        {/* Studio Help Card */}
        <div className="p-3 rounded-lg bg-ivory border border-border-luxury text-left">
          <div className="flex items-center space-x-2 text-charcoal font-medium text-[12px]">
            <HelpCircle className="w-3.5 h-3.5 text-gold" />
            <span>A little help?</span>
          </div>
          <p className="text-[11px] text-warm-grey mt-1">We’re here for your studio.</p>
          <a href="#help" className="inline-block mt-1 text-[11px] font-medium text-gold hover:underline">
            Visit help centre ↗
          </a>
        </div>

        {/* Owner Profile Dropdown */}
        <div className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-ivory cursor-pointer transition-colors">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-gold/20 text-gold-dark font-serif font-bold text-sm flex items-center justify-center border border-gold/30">
              P
            </div>
            <div className="text-left">
              <div className="text-[12px] font-semibold text-charcoal leading-tight">{studioOwner.name}</div>
              <div className="text-[10px] text-warm-grey">{studioOwner.role}</div>
            </div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-warm-grey" />
        </div>
      </div>
    </aside>
  );
}
