import React from 'react';
import { EnquiriesModule, BookingsModule, EventsModule } from './modules/WorkspaceModules';
import { FinanceModule, ExpensesModule, AnalyticsModule, TasksModule, SettingsModule } from './modules/BusinessModules';

export default function ModulePage({ moduleId, onNavigate }) {
  switch (moduleId) {
    case 'enquiries':
      return <EnquiriesModule onNavigate={onNavigate} />;
    case 'bookings':
      return <BookingsModule onNavigate={onNavigate} />;
    case 'events':
      return <EventsModule onNavigate={onNavigate} />;
    case 'finance':
      return <FinanceModule onNavigate={onNavigate} />;
    case 'expenses':
      return <ExpensesModule />;
    case 'analytics':
      return <AnalyticsModule />;
    case 'tasks':
      return <TasksModule />;
    case 'settings':
      return <SettingsModule />;
    default:
      return <EnquiriesModule onNavigate={onNavigate} />;
  }
}
