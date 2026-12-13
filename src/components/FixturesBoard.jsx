'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Clock3, MapPin, ExternalLink } from 'lucide-react';
import synced from '@/data/fixtures-synced.json';

const OPTIONS = [
  { id: 'all', label: 'All Teams' },
  { id: 'first', label: 'First Team' },
  { id: 'midweek', label: 'Midweek Team' },
  { id: 'ogs', label: "Camden OG's" },
];

const TEAM_NAMES = {
  first: 'First Team',
  midweek: 'Midweek Team',
  ogs: "Camden OG's",
};

function Match({ game }) {
  const isCamden = (name) => /^camden united(?: og['’]s)?$/i.test(name);
  const ground = ['midweek', 'ogs'].includes(game.team) ? 'Market Road Football Pitches' : game.ground;
  return (
    <li className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-[135px_1fr_auto] items-start sm:items-center gap-3 sm:gap-6">
      <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1">
        <span className="bg-gray-100 text-gray-800 font-oswald font-bold text-sm px-3 py-1 min-w-20 text-center">
          {game.played ? 'FT' : game.kickoff || 'TBC'}
        </span>
        <span className="text-xs uppercase font-oswald font-bold tracking-wide text-primary">{game.venue}</span>
      </div>
      <div>
        <p className="text-xs text-gray-500 mb-1 flex flex-wrap items-center gap-2">
          <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" /> {game.date}
        </p>
        <p className="font-oswald font-bold uppercase text-lg sm:text-xl leading-tight">
          <span className={isCamden(game.home) ? 'text-primary' : 'text-gray-900'}>{game.home}</span>
          <span className="mx-2 font-medium text-gray-600 normal-case">{game.played ? `${game.homeScore} – ${game.awayScore}` : 'vs'}</span>
          <span className={isCamden(game.away) ? 'text-primary' : 'text-gray-900'}>{game.away}</span>
        </p>
        <p className="text-xs uppercase text-gray-500 tracking-wider mt-1">{TEAM_NAMES[game.team]} · {game.competition || 'Fixture'}</p>
        {game.homePenalties != null && <p className="text-sm text-gray-600 mt-1">Penalties: {game.homePenalties}–{game.awayPenalties}</p>}
        {ground && (
          <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> {ground}
          </p>
        )}
      </div>
      <span className="font-oswald font-bold text-sm text-gray-400 uppercase tracking-wide hidden sm:inline">{game.played ? 'Full time' : 'vs'}</span>
    </li>
  );
}

export default function FixturesBoard({ gamesByTeam, sourceUrls, updatedAt }) {
  const [selected, setSelected] = useState('all');
  const [mode, setMode] = useState('fixtures');
  const displayedTeams = selected === 'all' ? ['first', 'midweek', 'ogs'] : [selected];
  const visible = useMemo(() => (selected === 'all' ? ['first', 'midweek', 'ogs'] : [selected])
    .flatMap((team) => mode === 'results' ? (synced.results?.[team] || []) : (gamesByTeam[team] || []))
    .sort((a, b) => (mode === 'results' ? b.dateISO.localeCompare(a.dateISO) : a.dateISO.localeCompare(b.dateISO)) || (a.kickoff || '').localeCompare(b.kickoff || '')), [selected, gamesByTeam, mode]);
  const pending = (synced.resultsPending || []).filter((match) => displayedTeams.includes(match.team));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter fixtures by Camden United team">
        {OPTIONS.map((option) => (
          <button
            type="button"
            key={option.id}
            onClick={() => setSelected(option.id)}
            aria-pressed={selected === option.id}
            className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-oswald font-bold uppercase tracking-wide border transition-colors ${selected === option.id ? 'bg-primary border-primary text-white' : 'border-gray-300 text-gray-700 bg-white hover:border-primary hover:text-primary'}`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="flex gap-2 mb-6" role="group" aria-label="Match view">
        {[{ id: 'fixtures', label: 'Upcoming fixtures' }, { id: 'results', label: 'Results' }].map((tab) => (
          <button key={tab.id} type="button" aria-pressed={mode === tab.id} onClick={() => setMode(tab.id)} className={`px-5 py-2.5 rounded-full border font-oswald font-bold uppercase text-sm ${mode === tab.id ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 border-gray-300 hover:border-primary'}`}>{tab.label}</button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-2xl sm:text-3xl font-oswald font-black uppercase text-gray-900">
          {mode === 'results' ? (selected === 'all' ? 'Match Results' : `${TEAM_NAMES[selected]} Results`) : (selected === 'all' ? 'Next Fixtures' : `${TEAM_NAMES[selected]} Fixtures`)}
        </h2>
        <p className="text-sm text-gray-500">{mode === 'results' ? '2026/27 · confirmed scores' : 'Next 3 matches per team'}</p>
      </div>

      {visible.length ? (
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {visible.map((game) => (
            <Match key={`${game.team}-${game.id}`} game={game} />
          ))}
        </ul>
      ) : (
        <div className="bg-gray-50 border border-gray-200 p-8 text-center text-gray-600">
          <Clock3 className="w-6 h-6 mx-auto mb-2" aria-hidden="true" />
          {mode === 'results' ? 'No confirmed scores available for this team yet.' : 'No confirmed upcoming fixtures available for this team yet.'}
        </div>
      )}
      {mode === 'fixtures' && selected === 'all' && !gamesByTeam.midweek?.length && (
        <p className="text-sm text-gray-500 mt-5">
          Midweek Team: no upcoming match details could be verified from FA Full-Time.
        </p>
      )}
      {mode === 'results' && pending.length > 0 && <div className="mt-5 text-sm text-gray-600"><p className="font-bold">Awaiting confirmed scores</p>{pending.map((match) => <p key={`${match.team}-${match.dateISO}`}>{match.dateISO.split('-').reverse().join('/')} · {match.home} vs {match.away}</p>)}</div>}
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-7 text-xs text-gray-600">
        {Object.entries(sourceUrls).filter(([id]) => selected === 'all' || id === selected).map(([id, url]) => (
          <a key={id} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary underline underline-offset-2">
            {TEAM_NAMES[id]} source <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>
      {mode === 'results' && synced.resultsCheckedAt && <p className="text-xs text-gray-500 mt-3">Results checked: {synced.resultsCheckedAt.split('-').reverse().join('/')}</p>}
      {mode === 'fixtures' && updatedAt && <p className="text-xs text-gray-400 mt-3">Last automatic fixture check: {new Date(updatedAt).toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'medium', timeStyle: 'short' })} UK time</p>}
    </div>
  );
}
