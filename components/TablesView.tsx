"use client";
import { useCallback, useEffect, useState } from "react";
import { makeQR, tableUrl } from "../lib/qr";

const BASE = "http://localhost:8000";

interface Table {
  id: number;
  created_at: string;
  restaurant_id: number;
  active_orders: number;
}

const getToken = () =>
  typeof window === "undefined" ? null : localStorage.getItem("dashboard_token");

export default function TablesView({ onAuthFail }: { onAuthFail: () => void }) {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [zoom, setZoom] = useState<Table | null>(null);

  const fetchTables = useCallback(async () => {
    const token = getToken();
    if (!token) return onAuthFail();
    try {
      const res = await fetch(`${BASE}/dashboard/tables`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) return onAuthFail();
      const data = await res.json();
      setTables(data.tables || []);
    } catch {
      console.error("Failed to fetch tables");
    } finally {
      setLoading(false);
    }
  }, [onAuthFail]);

  useEffect(() => {
    fetchTables();
  }, [fetchTables]);

  const addTable = async () => {
    setAdding(true);
    try {
      const res = await fetch(`${BASE}/dashboard/tables`, {
        method: "POST",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (res.ok) await fetchTables();
    } finally {
      setAdding(false);
    }
  };

  const deleteTable = async (id: number) => {
    const res = await fetch(`${BASE}/dashboard/tables/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    if (res.ok) setTables((prev) => prev.filter((t) => t.id !== id));
    else if (res.status === 409) alert("This table already has orders — it can't be deleted.");
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-white font-bold text-lg">Tables</h2>
          <p className="text-stone-400 text-sm">
            Each table has a unique QR code — print it and place it on the table.
          </p>
        </div>
        <button
          onClick={addTable}
          disabled={adding}
          className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-orange-500/20 flex items-center gap-2"
        >
          <span className="text-lg leading-none">+</span> Add Table
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-stone-500">Loading tables…</div>
      ) : tables.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
          <span className="text-5xl opacity-30">🍽️</span>
          <p className="text-stone-400 font-medium">No tables yet</p>
          <p className="text-stone-600 text-sm">Click “Add Table” to create your first QR code</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tables.map((t) => (
            <TableCard key={t.id} table={t} onDelete={deleteTable} onZoom={() => setZoom(t)} />
          ))}
        </div>
      )}

      {zoom && <QRModal table={zoom} onClose={() => setZoom(null)} />}
    </div>
  );
}

function TableCard({
  table,
  onDelete,
  onZoom,
}: {
  table: Table;
  onDelete: (id: number) => void;
  onZoom: () => void;
}) {
  const [qr, setQr] = useState<string>("");
  const url = tableUrl(table.id, table.restaurant_id);

  useEffect(() => {
    makeQR(url, 240).then(setQr);
  }, [url]);

  const download = () => {
    const a = document.createElement("a");
    a.href = qr;
    a.download = `table-${table.id}-qr.png`;
    a.click();
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-sm">
            {table.id}
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Table {table.id}</p>
            <p className="text-stone-500 text-[11px]">
              {table.active_orders > 0 ? `${table.active_orders} active order${table.active_orders !== 1 ? "s" : ""}` : "no active orders"}
            </p>
          </div>
        </div>
        {table.active_orders > 0 && (
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" title="Active orders" />
        )}
      </div>

      <button
        onClick={onZoom}
        className="bg-white rounded-xl p-3 flex items-center justify-center hover:ring-2 hover:ring-orange-400 transition-all"
        title="Click to enlarge"
      >
        {qr ? (
          <img src={qr} alt={`QR for table ${table.id}`} className="w-full aspect-square object-contain" />
        ) : (
          <div className="w-full aspect-square animate-pulse bg-stone-200 rounded" />
        )}
      </button>

      <div className="flex gap-2">
        <button
          onClick={download}
          className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold py-2 rounded-lg transition-all border border-stone-700"
        >
          ↓ PNG
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(url)}
          className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold py-2 rounded-lg transition-all border border-stone-700"
        >
          ⧉ Link
        </button>
        <button
          onClick={() => onDelete(table.id)}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold px-3 py-2 rounded-lg transition-all border border-red-500/20"
          title="Delete table"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

function QRModal({ table, onClose }: { table: Table; onClose: () => void }) {
  const [qr, setQr] = useState("");
  const url = tableUrl(table.id, table.restaurant_id);
  useEffect(() => {
    makeQR(url, 640).then(setQr);
  }, [url]);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <p className="text-stone-900 font-extrabold text-xl">Table {table.id}</p>
        {qr ? (
          <img src={qr} alt={`QR for table ${table.id}`} className="w-full aspect-square object-contain" />
        ) : (
          <div className="w-full aspect-square animate-pulse bg-stone-200 rounded-xl" />
        )}
        <p className="text-stone-500 text-xs text-center break-all">{url}</p>
        <button
          onClick={onClose}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}
