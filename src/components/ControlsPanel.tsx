import { MoveHorizontal, Shield, Swords } from 'lucide-react'

import { CONTROL_SCHEMES } from '@/utils/combat'

export function ControlsPanel() {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {CONTROL_SCHEMES.map((scheme) => (
        <article key={scheme.id} className="pixel-panel px-5 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.28em] text-slate-400">控制台</p>
              <h2 className="mt-2 text-lg font-semibold text-white">{scheme.name}</h2>
            </div>
            <div
              className="h-4 w-4 rounded-none border"
              style={{ backgroundColor: scheme.accent, boxShadow: `0 0 16px ${scheme.accent}` }}
            />
          </div>

          <div className="mt-5 grid gap-3">
            {scheme.keys.map((entry, index) => {
              const Icon = index === 0 ? MoveHorizontal : index === 1 ? Swords : Shield

              return (
                <div key={entry.label} className="flex items-center justify-between gap-4 border border-slate-800 bg-slate-950/70 px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-sm text-slate-300">
                    <Icon className="h-4 w-4" />
                    {entry.label}
                  </span>
                  <span className="font-display text-sm uppercase tracking-[0.22em] text-white">{entry.value}</span>
                </div>
              )
            })}
          </div>
        </article>
      ))}
    </section>
  )
}
