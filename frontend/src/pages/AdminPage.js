import React from 'react';
import { Navigate } from 'react-router-dom';
import { Show, UserButton } from '@clerk/react';
import { Inbox, CalendarDays, BarChart3, Users, ShieldAlert } from 'lucide-react';
import { useAdminGet } from '../components/admin/adminUtils';
import { RecordsTab } from '../components/admin/RecordsTab';
import { StatsTab, UsersTab } from '../components/admin/StatsUsersTabs';

const TABS = [
  { id: 'leads', label: 'Contatti', icon: Inbox },
  { id: 'bookings', label: 'Prenotazioni', icon: CalendarDays },
  { id: 'stats', label: 'Statistiche', icon: BarChart3 },
  { id: 'users', label: 'Amministratori', icon: Users },
];

function AdminDashboard() {
  const { data: me, loading } = useAdminGet('/me');
  const [tab, setTab] = React.useState('leads');
  if (loading) return <p className="text-chrome-300">Caricamento...</p>;
  if (!me || me.role !== 'admin') {
    return (
      <div className="border border-white/15 bg-navy-900 p-10 max-w-xl" data-testid="admin-forbidden">
        <ShieldAlert className="w-8 h-8 text-chrome-200" />
        <h2 className="font-display text-3xl text-white mt-5">Accesso non autorizzato</h2>
        <p className="text-chrome-100 mt-3">Il tuo account ({me?.email}) non è amministratore. Chiedi a un amministratore di abilitarti.</p>
      </div>
    );
  }
  return (
    <>
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`chip ${tab === id ? 'chip-active' : ''}`} data-testid={`admin-tab-btn-${id}`}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>
      {tab === 'leads' && <RecordsTab kind="leads" />}
      {tab === 'bookings' && <RecordsTab kind="bookings" />}
      {tab === 'stats' && <StatsTab />}
      {tab === 'users' && <UsersTab />}
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-24 container-prose" data-testid="admin-page">
      <div className="flex items-center justify-between gap-4 mb-10">
        <div>
          <span className="eyebrow">Marxen Group</span>
          <h1 className="font-display text-4xl sm:text-5xl text-white mt-4">Area riservata</h1>
        </div>
        <Show when="signed-in"><UserButton /></Show>
      </div>
      <Show when="signed-in"><AdminDashboard /></Show>
      <Show when="signed-out"><Navigate to="/sign-in" replace /></Show>
    </main>
  );
}
