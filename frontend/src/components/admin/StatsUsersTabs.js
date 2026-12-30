import React from 'react';
import { useAdminGet, useAdminPatch, fmtDate } from './adminUtils';

const Box = ({ label, value, testid }) => (
  <div className="bg-navy-900 border border-white/10 p-5" data-testid={testid}>
    <p className="text-xs text-chrome-300 uppercase tracking-[0.12em]">{label}</p>
    <p className="font-display text-4xl text-white mt-2">{value}</p>
  </div>
);

const List = ({ title, rows }) => {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="bg-navy-900 border border-white/10 p-5">
      <p className="text-xs text-chrome-300 uppercase tracking-[0.12em] mb-4">{title}</p>
      {rows.length === 0 && <p className="text-sm text-chrome-300">Nessun dato</p>}
      <ul className="space-y-2.5">
        {rows.map((r) => (
          <li key={r.key} className="text-sm">
            <div className="flex justify-between gap-3 text-chrome-100"><span className="truncate">{r.key}</span><span>{r.count}</span></div>
            <div className="h-1 bg-white/5 mt-1"><div className="h-1 bg-chrome-200" style={{ width: `${(r.count / max) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const StatsTab = () => {
  const [days, setDays] = React.useState(30);
  const { data, loading } = useAdminGet(`/admin/stats?days=${days}`, [days]);
  const maxDay = Math.max(1, ...(data?.daily || []).map((d) => d.pageviews));
  return (
    <div data-testid="admin-tab-stats">
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {[7, 30, 90, 365].map((d) => (
          <button key={d} type="button" onClick={() => setDays(d)} className={`chip ${days === d ? 'chip-active' : ''}`} data-testid={`admin-stats-range-${d}`}>{d} giorni</button>
        ))}
        <p className="ms-auto text-xs text-chrome-300">Solo visitatori che hanno accettato le statistiche nel banner cookie</p>
      </div>
      {loading || !data ? <p className="text-chrome-300">Caricamento...</p> : (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Box label="Visitatori" value={data.visitors} testid="admin-stat-visitors" />
            <Box label="Pagine viste" value={data.pageviews} testid="admin-stat-pageviews" />
            <Box label="Contatti" value={data.leads} testid="admin-stat-leads" />
            <Box label="Call prenotate" value={data.bookings} testid="admin-stat-bookings" />
          </div>
          <div className="bg-navy-900 border border-white/10 p-5">
            <p className="text-xs text-chrome-300 uppercase tracking-[0.12em] mb-4">Pagine viste al giorno</p>
            <div className="flex items-end gap-1 h-40" data-testid="admin-stats-chart">
              {data.daily.map((d) => (
                <div key={d.date} className="flex-1 bg-chrome-200/80 hover:bg-white min-w-[3px]" style={{ height: `${(d.pageviews / maxDay) * 100}%` }} title={`${d.date}: ${d.pageviews} pagine, ${d.visitors} visitatori`} />
              ))}
              {data.daily.length === 0 && <p className="text-sm text-chrome-300">Nessuna visita nel periodo</p>}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <List title="Pagine più viste" rows={data.pages} />
            <List title="Provenienza" rows={data.referrers} />
            <List title="Lingue" rows={data.locales} />
            <List title="Dispositivi" rows={data.devices} />
          </div>
        </div>
      )}
    </div>
  );
};

export const UsersTab = () => {
  const { data, loading, reload } = useAdminGet('/users');
  const patch = useAdminPatch();
  const [msg, setMsg] = React.useState(null);
  const change = async (uid, role) => {
    setMsg(null);
    try { await patch(`/users/${uid}/role`, { role }); reload(); } catch (e) { setMsg(e?.response?.status === 409 ? 'Deve restare almeno un amministratore' : 'Operazione non consentita'); }
  };
  return (
    <div data-testid="admin-tab-users">
      <p className="text-chrome-100 mb-6 max-w-2xl">Per aggiungere un amministratore: chiedi alla persona di registrarsi da <span className="text-white">/sign-up</span>, poi qui imposta il suo ruolo su <span className="text-white">admin</span>.</p>
      {msg && <p className="text-red-100 text-sm mb-4" data-testid="admin-users-error">{msg}</p>}
      {loading || !data ? <p className="text-chrome-300">Caricamento...</p> : (
        <div className="overflow-x-auto border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-navy-900 text-chrome-300 text-xs uppercase tracking-[0.1em]"><tr><th className="px-4 py-3 text-start">Email</th><th className="px-4 py-3 text-start">Nome</th><th className="px-4 py-3 text-start">Registrato</th><th className="px-4 py-3 text-start">Ruolo</th></tr></thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u.user_id} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white">{u.email || u.user_id}</td>
                  <td className="px-4 py-3 text-chrome-100">{u.name || '—'}</td>
                  <td className="px-4 py-3 text-chrome-100">{fmtDate(u.created_at)}</td>
                  <td className="px-4 py-3">
                    <select className="input-marxen !py-2 !text-sm !w-auto" value={u.role} onChange={(e) => change(u.user_id, e.target.value)} data-testid={`admin-role-${u.user_id}`}>
                      {data.roles.map((r) => <option key={r} value={r} className="bg-navy-900">{r}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
