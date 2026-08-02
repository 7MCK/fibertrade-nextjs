'use client'
import { useMemo, useState } from 'react'
import { mockListings } from '../lib/mock-listings'

export default function FiberFinder() {
  const [category, setCategory] = useState('')
  const [profile, setProfile] = useState('')
  const [colorGrade, setColorGrade] = useState('')
  const [origin, setOrigin] = useState('')
  const [minDtex, setMinDtex] = useState('')
  const [maxDtex, setMaxDtex] = useState('')
  const [minCut, setMinCut] = useState('')
  const [maxCut, setMaxCut] = useState('')

  const filtered = useMemo(() => {
    return mockListings.filter((l) => {
      if (category && l.category !== category) return false
      if (profile && l.profile !== profile) return false
      if (colorGrade && l.colorGrade !== colorGrade) return false
      if (origin && l.origin !== origin) return false
      if (minDtex && l.dtex < parseFloat(minDtex)) return false
      if (maxDtex && l.dtex > parseFloat(maxDtex)) return false
      if (minCut && l.cutLength < parseFloat(minCut)) return false
      if (maxCut && l.cutLength > parseFloat(maxCut)) return false
      return true
    })
  }, [category, profile, colorGrade, origin, minDtex, maxDtex, minCut, maxCut])

  const reset = () => {
    setCategory(''); setProfile(''); setColorGrade(''); setOrigin('')
    setMinDtex(''); setMaxDtex(''); setMinCut(''); setMaxCut('')
  }

  return (
    <>
      <div className="finder-panel">
        <div className="finder-grid">
          <div className="finder-field">
            <label>Fiber type</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Any</option>
              <option value="PET">PET</option>
              <option value="PP">PP</option>
              <option value="PA">PA</option>
            </select>
          </div>
          <div className="finder-field">
            <label>Min dtex</label>
            <input type="number" step="0.1" placeholder="e.g. 1.3" value={minDtex} onChange={(e) => setMinDtex(e.target.value)} />
          </div>
          <div className="finder-field">
            <label>Max dtex</label>
            <input type="number" step="0.1" placeholder="e.g. 28" value={maxDtex} onChange={(e) => setMaxDtex(e.target.value)} />
          </div>
          <div className="finder-field">
            <label>Min cut length (mm)</label>
            <input type="number" placeholder="e.g. 32" value={minCut} onChange={(e) => setMinCut(e.target.value)} />
          </div>
          <div className="finder-field">
            <label>Max cut length (mm)</label>
            <input type="number" placeholder="e.g. 150" value={maxCut} onChange={(e) => setMaxCut(e.target.value)} />
          </div>
          <div className="finder-field">
            <label>Profile</label>
            <select value={profile} onChange={(e) => setProfile(e.target.value)}>
              <option value="">Any</option>
              <option value="Solid">Solid</option>
              <option value="Hollow">Hollow</option>
              <option value="Bi-component">Bi-component</option>
            </select>
          </div>
          <div className="finder-field">
            <label>Color</label>
            <select value={colorGrade} onChange={(e) => setColorGrade(e.target.value)}>
              <option value="">Any</option>
              <option value="White">White</option>
              <option value="Black">Black</option>
            </select>
          </div>
          <div className="finder-field">
            <label>Origin</label>
            <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
              <option value="">Any</option>
              <option value="Virgin">Virgin</option>
              <option value="Semi-virgin">Semi-virgin</option>
              <option value="Regenerated">Regenerated</option>
            </select>
          </div>
          <div className="finder-field">
            <label>&nbsp;</label>
            <button className="finder-reset" onClick={reset} type="button">Reset filters</button>
          </div>
        </div>
        <div className="finder-count">{filtered.length} of {mockListings.length} listings match your spec</div>
      </div>

      <div className="listing-grid">
        {filtered.map((l) => (
          <div key={l.title} className="listing-card">
            <div className="listing-top">
              <span className="listing-tag" style={{ background: l.color }}>{l.category} Fiber</span>
              <span className="listing-tag" style={{ background: l.type === 'RFQ' ? 'var(--ink)' : 'var(--slate)' }}>{l.type}</span>
            </div>
            <h3>{l.title}</h3>
            <div className="listing-meta">Volume: {l.volume}</div>
            <div className="listing-meta">Location: {l.location}</div>
            <div className="listing-specs">
              <span className="listing-spec-chip">{l.dtex} dtex</span>
              {l.cutLength > 0 && <span className="listing-spec-chip">{l.cutLength}mm cut</span>}
              <span className="listing-spec-chip">{l.profile}</span>
              <span className="listing-spec-chip">{l.colorGrade}</span>
              <span className="listing-spec-chip">{l.origin}</span>
            </div>
            <div className="listing-price">{l.price}</div>
            <div className="listing-verified">✓ Verified counterparty (sample)</div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="disclaimer-note" style={{ marginTop: '20px' }}>No sample listings match those filters. Try widening your spec range.</div>
      )}
    </>
  )
}
