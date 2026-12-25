'use client';

import React, { useState } from 'react';
import { TransactionLog, ChildHero } from '../types';
import { 
  History, 
  Filter, 
  Search, 
  Coins, 
  Sparkles, 
  HeartCrack, 
  ShoppingBag, 
  Crown,
  Calendar,
  CheckCircle2
} from 'lucide-react';

interface ParentTimelineProps {
  logs: TransactionLog[];
  heroes: ChildHero[];
}

export const ParentTimeline: React.FC<ParentTimelineProps> = ({ logs, heroes }) => {
  const [selectedChildFilter, setSelectedChildFilter] = useState<string>('all');
  const [selectedActionFilter, setSelectedActionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredLogs = logs.filter((log) => {
    if (selectedChildFilter !== 'all' && log.childId !== selectedChildFilter) return false;
    if (selectedActionFilter !== 'all' && log.actionType !== selectedActionFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = log.habitTitle.toLowerCase().includes(q);
      const matchNote = log.note ? log.note.toLowerCase().includes(q) : false;
      const matchChild = log.childName.toLowerCase().includes(q);
      if (!matchTitle && !matchNote && !matchChild) return false;
    }
    return true;
  });

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' · ' + date.toLocaleDateString([], { day: '2-digit', month: 'short' });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="space-y-5">
      {/* Filters and Search Bar */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5 border border-slate-700/60 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-base font-black text-white flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-400" />
              <span>Libro Mayor Contable y Registro Histórico</span>
            </h4>
            <p className="text-xs text-slate-400">Auditoría completa de XP, monedas y vidas registradas.</p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar en historial..."
              className="w-full pl-9 pr-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/50">
          <span className="text-xs text-slate-400 font-bold flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filtrar:
          </span>

          {/* Child Filter */}
          <select
            value={selectedChildFilter}
            onChange={(e) => setSelectedChildFilter(e.target.value)}
            className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white font-bold"
          >
            <option value="all">Todos los Héroes</option>
            {heroes.map((h) => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>

          {/* Action Type Filter */}
          <select
            value={selectedActionFilter}
            onChange={(e) => setSelectedActionFilter(e.target.value)}
            className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white font-bold"
          >
            <option value="all">Todas las Acciones</option>
            <option value="positive_habit">Aciertos (+XP)</option>
            <option value="slip_heart_loss">Deslices (-1 ❤️)</option>
            <option value="reward_redemption">Canjes de Tienda</option>
            <option value="perfect_day_bonus">Bonos de Día Perfecto</option>
          </select>

          <span className="text-xs text-slate-400 ml-auto font-bold">
            {filteredLogs.length} registros
          </span>
        </div>
      </div>

      {/* Logs Table / Cards */}
      <div className="space-y-2.5">
        {filteredLogs.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-3xl border border-slate-800">
            <p className="text-sm text-slate-400">No se encontraron eventos con los filtros seleccionados.</p>
          </div>
        ) : (
          filteredLogs.map((log) => {
            const isPositive = log.xpDelta > 0 || log.coinDelta > 0;
            const isSlip = log.heartDelta < 0;
            const isRedemption = log.actionType === 'reward_redemption';

            return (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl glass-panel border border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                    isSlip
                      ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                      : isRedemption
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                      : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  }`}>
                    {isSlip && <HeartCrack className="w-5 h-5" />}
                    {isRedemption && <ShoppingBag className="w-5 h-5" />}
                    {isPositive && !isRedemption && <Sparkles className="w-5 h-5" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white text-sm">{log.habitTitle}</span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[10px] font-bold text-indigo-300">
                        {log.childName}
                      </span>
                    </div>
                    {log.note && (
                      <p className="text-slate-400 italic text-[11px] mt-0.5">&quot;{log.note}&quot;</p>
                    )}
                    <span className="text-[10px] text-slate-500 mt-0.5 block">{formatTime(log.timestamp)}</span>
                  </div>
                </div>

                {/* Balance Delta Badge */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {log.xpDelta !== 0 && (
                    <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-black">
                      +{log.xpDelta} XP
                    </span>
                  )}
                  {log.coinDelta !== 0 && (
                    <span className={`px-2.5 py-1 rounded-xl font-black border ${
                      log.coinDelta > 0 
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    }`}>
                      {log.coinDelta > 0 ? `+${log.coinDelta}` : log.coinDelta} 🪙
                    </span>
                  )}
                  {log.heartDelta !== 0 && (
                    <span className="px-2.5 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 font-black">
                      {log.heartDelta} ❤️
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
