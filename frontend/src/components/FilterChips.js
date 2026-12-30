import React from 'react';

export const FilterChips = ({ items, active, onChange, testidPrefix }) => (
  <div className="-mx-6 px-6 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar" data-testid={`${testidPrefix}-filters`}>
    <div className="flex gap-2 sm:flex-wrap w-max sm:w-auto">
      {items.map((f) => {
        const on = active === f.id;
        return (
          <button
            key={f.id}
            type="button"
            onClick={() => onChange(f.id)}
            data-testid={`${testidPrefix}-filter-${f.id}`}
            aria-pressed={on}
            className={`chip ${on ? 'chip-active' : ''}`}
          >
            {f.label}
            {typeof f.count === 'number' && <span className="chip-count">{f.count}</span>}
          </button>
        );
      })}
    </div>
  </div>
);
