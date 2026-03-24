// Plant type definitions: color matches the VCE map legend
export const PLANT_TYPES = {
  Coal:    { color: '#2C2C2C', label: 'Coal' },
  NGCC:    { color: '#808080', label: 'NGCC' },
  NGCT:    { color: '#C0C0C0', label: 'NGCT' },
  Storage: { color: '#F39C12', label: 'Storage' },
  Nuclear: { color: '#8E44AD', label: 'Nuclear' },
  Hydro:   { color: '#2EAEE0', label: 'Hydro' },
  Wind:    { color: '#8B8000', label: 'Wind' },
  Offshore:{ color: '#1A5276', label: 'Offshore' },
  DPV:     { color: '#7B241C', label: 'DPV' },
  UPV:     { color: '#E74C3C', label: 'UPV' },
  CSP:     { color: '#E67E22', label: 'CSP' },
  GeoBio:  { color: '#A9DFBF', label: 'Geo/Bio' },
  CCS:     { color: '#B7950B', label: 'CCS' },
  SMR:     { color: '#F1948A', label: 'SMR' },
  ARTES:   { color: '#CC00FF', label: 'ARTES' },
  HTGR:    { color: '#76448A', label: 'HTGR' },
}

// Size legend breakpoints (MW → approximate display radius in px)
export const SIZE_LEGEND = [
  { mw: 50,    label: '50 MW' },
  { mw: 500,   label: '500 MW' },
  { mw: 1000,  label: '1000 MW' },
  { mw: 1500,  label: '1500 MW' },
  { mw: 2000,  label: '2000 MW' },
  { mw: 2500,  label: '2500 MW' },
  { mw: 3500,  label: '>2500 MW' },
]

// Convert MW capacity to circle radius in pixels
export function capacityToRadius(mw) {
  return Math.max(3, Math.sqrt(mw / 50) * 3)
}
