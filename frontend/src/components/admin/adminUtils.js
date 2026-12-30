import React from 'react';
import { useAuth } from '@clerk/react';
import { api } from '../../lib/api';

export function useAdminGet(path, deps = []) {
  const { getToken } = useAuth();
  const [state, setState] = React.useState({ data: null, error: null, loading: true });
  const reload = React.useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    try {
      const r = await api.get(path, { headers: { Authorization: `Bearer ${await getToken()}` } });
      setState({ data: r.data, error: null, loading: false });
    } catch (e) {
      setState({ data: null, error: e?.response?.status || 'error', loading: false });
    }
  }, [path, ...deps]);
  React.useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}

export function useAdminPatch() {
  const { getToken } = useAuth();
  return async (path, body) => api.patch(path, body, { headers: { Authorization: `Bearer ${await getToken()}` } });
}

export function downloadCsv(filename, rows, columns) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [columns.map((c) => esc(c.label)).join(';'), ...rows.map((r) => columns.map((c) => esc(c.get(r))).join(';'))].join('\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const fmtDate = (iso) => (iso ? new Date(iso).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' }) : '—');

export const inRange = (iso, from, to) => {
  const d = (iso || '').slice(0, 10);
  return (!from || d >= from) && (!to || d <= to);
};

export const Toolbar = ({ children, onExport, count }) => (
  <div className="flex flex-wrap items-end gap-3 mb-6">
    {children}
    <div className="ms-auto flex items-center gap-4">
      <span className="text-sm text-chrome-300" data-testid="admin-count">{count} risultati</span>
      <button type="button" onClick={onExport} className="btn-secondary text-xs" data-testid="admin-export-csv">Esporta CSV</button>
    </div>
  </div>
);

export const Field = ({ label, children }) => (
  <label className="flex flex-col gap-1.5 text-xs text-chrome-300 uppercase tracking-[0.12em]">
    {label}
    {children}
  </label>
);

export const inputCls = 'input-marxen !py-2.5 !text-sm normal-case tracking-normal';
