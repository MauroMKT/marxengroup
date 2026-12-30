import React from 'react';
import { useAdminGet, downloadCsv, fmtDate, inRange, Toolbar, Field, inputCls } from './adminUtils';

export const RecordsTab = ({ kind }) => {
  const isLeads = kind === 'leads';
  const { data, loading, error } = useAdminGet(`/admin/${kind}`);
  const [q, setQ] = React.useState('');
  const [interest, setInterest] = React.useState('');
  const [status, setStatus] = React.useState('');
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');

  const rows = (data || []).filter((r) => {
    const text = `${r.name} ${r.email} ${r.company || ''} ${r.message || r.notes || ''}`.toLowerCase();
    return (!q || text.includes(q.toLowerCase()))
      && (!interest || r.interest === interest)
      && (isLeads || !status || r.status === status)
      && inRange(isLeads ? r.created_at : r.start, from, to);
  });
  const interests = [...new Set((data || []).map((r) => r.interest).filter(Boolean))];

  const columns = isLeads
    ? [
        { label: 'Data', get: (r) => fmtDate(r.created_at) }, { label: 'Nome', get: (r) => r.name }, { label: 'Email', get: (r) => r.email },
        { label: 'Azienda', get: (r) => r.company }, { label: 'Telefono', get: (r) => r.phone }, { label: 'Interesse', get: (r) => r.interest },
        { label: 'Lingua', get: (r) => r.locale }, { label: 'Questionario', get: (r) => (r.quiz ? `${r.quiz.standard} ${r.quiz.score}%` : '') },
        { label: 'Messaggio', get: (r) => r.message },
      ]
    : [
        { label: 'Call', get: (r) => fmtDate(r.start) }, { label: 'Stato', get: (r) => (r.status === 'cancelled' ? 'Annullata' : 'Attiva') },
        { label: 'Nome', get: (r) => r.name }, { label: 'Email', get: (r) => r.email }, { label: 'Azienda', get: (r) => r.company },
        { label: 'Interesse', get: (r) => r.interest }, { label: 'Lingua', get: (r) => r.locale }, { label: 'Note', get: (r) => r.notes },
        { label: 'Prenotata il', get: (r) => fmtDate(r.created_at) },
      ];

  if (error) return <p className="text-red-100" data-testid="admin-error">Errore nel caricamento ({error})</p>;
  return (
    <div data-testid={`admin-tab-${kind}`}>
      <Toolbar count={rows.length} onExport={() => downloadCsv(`${kind}-marxen.csv`, rows, columns)}>
        <Field label="Cerca"><input className={inputCls} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nome, email, azienda..." data-testid="admin-filter-search" /></Field>
        <Field label="Interesse">
          <select className={inputCls} value={interest} onChange={(e) => setInterest(e.target.value)} data-testid="admin-filter-interest">
            <option value="" className="bg-navy-900">Tutti</option>
            {interests.map((i) => <option key={i} value={i} className="bg-navy-900">{i}</option>)}
          </select>
        </Field>
        {!isLeads && (
          <Field label="Stato">
            <select className={inputCls} value={status} onChange={(e) => setStatus(e.target.value)} data-testid="admin-filter-status">
              <option value="" className="bg-navy-900">Tutti</option>
              <option value="active" className="bg-navy-900">Attive</option>
              <option value="cancelled" className="bg-navy-900">Annullate</option>
            </select>
          </Field>
        )}
        <Field label="Dal"><input type="date" className={inputCls} value={from} onChange={(e) => setFrom(e.target.value)} data-testid="admin-filter-from" /></Field>
        <Field label="Al"><input type="date" className={inputCls} value={to} onChange={(e) => setTo(e.target.value)} data-testid="admin-filter-to" /></Field>
      </Toolbar>
      {loading ? <p className="text-chrome-300">Caricamento...</p> : (
        <div className="overflow-x-auto border border-white/10">
          <table className="w-full text-sm text-start" data-testid={`admin-table-${kind}`}>
            <thead className="bg-navy-900 text-chrome-300 text-xs uppercase tracking-[0.1em]">
              <tr>{columns.map((c) => <th key={c.label} className="px-4 py-3 text-start font-semibold whitespace-nowrap">{c.label}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-white/10 hover:bg-white/[0.03] align-top">
                  {columns.map((c) => <td key={c.label} className="px-4 py-3 text-chrome-100 max-w-xs">{c.get(r) || '—'}</td>)}
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-chrome-300">Nessun risultato</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
