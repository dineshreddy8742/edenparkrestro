import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { OrderLine, TableDish, TableOrder, orderLines, useTableDishes } from './tableMenu';

interface TableState {
  dishes: TableDish[];
  lines: OrderLine[];
  /** Add (or, with negative numbers, take away) plates. */
  add: (items: TableOrder) => void;
  clear: () => void;
}

const TableContext = createContext<TableState | null>(null);

/** The guest's table, shared by the home, menu and booking screens. */
export const TableProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dishes = useTableDishes();
  const [order, setOrder] = useState<TableOrder>({});
  const add = useCallback((items: TableOrder) => {
    setOrder((prev) => {
      const next = { ...prev };
      Object.entries(items).forEach(([id, n]) => {
        next[id] = Math.min(50, (next[id] ?? 0) + n);
        if (next[id] <= 0) delete next[id];
      });
      return next;
    });
  }, []);
  const clear = useCallback(() => setOrder({}), []);
  const lines = useMemo(() => orderLines(order, dishes), [order, dishes]);
  const value = useMemo(() => ({ dishes, lines, add, clear }), [dishes, lines, add, clear]);
  return <TableContext.Provider value={value}>{children}</TableContext.Provider>;
};

export const useTable = () => {
  const ctx = useContext(TableContext);
  if (!ctx) throw new Error('useTable must be used inside TableProvider');
  return ctx;
};
