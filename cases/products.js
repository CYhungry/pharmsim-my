/* Community pharmacy shelf. Active ingredient + strength + form is always the label.
   Brand names: none shown in Phase 1 (only to be added once confirmed as NPRA-registered). Packaging art is original. */
window.PS = window.PS || {};
PS.shelves = [
  { id: 'pain', name: { en: 'Pain & fever', ms: 'Sakit & demam', zh: '止痛退烧' } },
  { id: 'cold', name: { en: 'Cough, cold & allergy', ms: 'Batuk, selesema & alahan', zh: '咳嗽感冒过敏' } },
  { id: 'gut', name: { en: 'Stomach & gut', ms: 'Perut & penghadaman', zh: '肠胃' } },
  { id: 'skin', name: { en: "Skin & women's health", ms: 'Kulit & kesihatan wanita', zh: '皮肤与女性健康' } },
  { id: 'other', name: { en: 'Vitamins & first aid', ms: 'Vitamin & pertolongan cemas', zh: '维他命与急救' } }
];
PS.products = [
  // pain & fever
  { id: 'para500', shelf: 'pain', shape: 'box', c: '#2f7fd6', name: 'Paracetamol 500 mg tablets', kind: 'paracetamol' },
  { id: 'para120', shelf: 'pain', shape: 'bottle', c: '#e86f9a', name: 'Paracetamol 120 mg/5 mL oral suspension', kind: 'paracetamol' },
  { id: 'para250', shelf: 'pain', shape: 'bottle', c: '#d4519a', name: 'Paracetamol 250 mg/5 mL oral suspension', kind: 'paracetamol' },
  { id: 'ibu200', shelf: 'pain', shape: 'box', c: '#e0533d', name: 'Ibuprofen 200 mg tablets', kind: 'nsaid' },
  { id: 'ibususp', shelf: 'pain', shape: 'bottle', c: '#f08a24', name: 'Ibuprofen 100 mg/5 mL oral suspension', kind: 'nsaid' },
  { id: 'mef250', shelf: 'pain', shape: 'box', c: '#7a4fc9', name: 'Mefenamic acid 250 mg capsules', kind: 'nsaid' },
  { id: 'asp300', shelf: 'pain', shape: 'box', c: '#9aa3ad', name: 'Aspirin 300 mg dispersible tablets', kind: 'nsaid' },
  { id: 'diclogel', shelf: 'pain', shape: 'tube', c: '#2aa597', name: 'Diclofenac 1% gel', kind: 'nsaid-topical' },
  // cold & allergy
  { id: 'pse', shelf: 'cold', shape: 'box', c: '#c23b3b', name: 'Pseudoephedrine 60 mg tablets', kind: 'decongestant' },
  { id: 'pseco', shelf: 'cold', shape: 'box', c: '#e2643b', name: 'Paracetamol 500 mg + pseudoephedrine 30 mg tablets (cold & flu)', kind: 'decongestant' },
  { id: 'oxy', shelf: 'cold', shape: 'spray', c: '#3b8fc2', name: 'Oxymetazoline 0.05% nasal spray', kind: 'decongestant' },
  { id: 'saline', shelf: 'cold', shape: 'spray', c: '#6fc2e0', name: 'Sodium chloride 0.9% nasal spray (saline)', kind: 'saline' },
  { id: 'lora', shelf: 'cold', shape: 'box', c: '#3bb07a', name: 'Loratadine 10 mg tablets', kind: 'antihistamine' },
  { id: 'cetir', shelf: 'cold', shape: 'box', c: '#2b9a6b', name: 'Cetirizine 10 mg tablets', kind: 'antihistamine' },
  { id: 'chlor', shelf: 'cold', shape: 'box', c: '#8bbf3b', name: 'Chlorphenamine 4 mg tablets', kind: 'antihistamine' },
  { id: 'dexsyr', shelf: 'cold', shape: 'bottle', c: '#b5651d', name: 'Dextromethorphan 15 mg/5 mL syrup', kind: 'antitussive' },
  { id: 'lozenge', shelf: 'cold', shape: 'box', c: '#f2b64a', name: 'Amylmetacresol/dichlorobenzyl alcohol lozenges', kind: 'lozenge' },
  // gut
  { id: 'antacid', shelf: 'gut', shape: 'bottle', c: '#f4f4f4', name: 'Aluminium hydroxide + magnesium hydroxide oral suspension (antacid)', kind: 'antacid' },
  { id: 'alginate', shelf: 'gut', shape: 'bottle', c: '#4fa36b', name: 'Sodium alginate + bicarbonate oral suspension', kind: 'antacid' },
  { id: 'omep', shelf: 'gut', shape: 'box', c: '#7b3fa0', name: 'Omeprazole 20 mg capsules', kind: 'ppi' },
  { id: 'lope', shelf: 'gut', shape: 'box', c: '#3f6fa0', name: 'Loperamide 2 mg capsules', kind: 'antidiarrhoeal' },
  { id: 'ors', shelf: 'gut', shape: 'sachet', c: '#f08a24', name: 'Oral rehydration salts sachets', kind: 'ors' },
  { id: 'lact', shelf: 'gut', shape: 'bottle', c: '#e9d36a', name: 'Lactulose 3.3 g/5 mL solution', kind: 'laxative' },
  // skin & women's health
  { id: 'clopess', shelf: 'skin', shape: 'box', c: '#d14f8a', name: 'Clotrimazole 500 mg vaginal pessary', kind: 'antifungal' },
  { id: 'clocrm', shelf: 'skin', shape: 'tube', c: '#e27fb0', name: 'Clotrimazole 1% cream', kind: 'antifungal' },
  { id: 'fluc', shelf: 'skin', shape: 'box', c: '#a33f7b', name: 'Fluconazole 150 mg capsule', kind: 'antifungal-oral' },
  { id: 'hc1', shelf: 'skin', shape: 'tube', c: '#8a9fb5', name: 'Hydrocortisone 1% cream', kind: 'steroid' },
  { id: 'calam', shelf: 'skin', shape: 'bottle', c: '#f2a6a0', name: 'Calamine lotion', kind: 'emollient' },
  { id: 'emoll', shelf: 'skin', shape: 'tube', c: '#cfe3e8', name: 'Emollient cream (aqueous)', kind: 'emollient' },
  // other
  { id: 'vitc', shelf: 'other', shape: 'bottle', c: '#f5a623', name: 'Vitamin C 500 mg chewable tablets', kind: 'vitamin' },
  { id: 'fefum', shelf: 'other', shape: 'box', c: '#8b2f2f', name: 'Ferrous fumarate 200 mg tablets', kind: 'iron' },
  { id: 'povi', shelf: 'other', shape: 'bottle', c: '#6b3b1f', name: 'Povidone-iodine 10% antiseptic solution', kind: 'antiseptic' },
  { id: 'thermo', shelf: 'other', shape: 'box', c: '#5d7d8f', name: 'Digital thermometer', kind: 'device' }
];

PS.productArt = function (p, w = 72, h = 84) {
  const c = p.c, dark = 'rgba(0,0,0,.18)';
  const label = `<rect x="14" y="34" width="44" height="22" rx="3" fill="#fff" opacity=".92"/><rect x="18" y="39" width="30" height="3" rx="1.5" fill="${c}"/><rect x="18" y="45" width="22" height="2.5" rx="1.2" fill="#9aa"/><rect x="18" y="50" width="26" height="2.5" rx="1.2" fill="#9aa"/>`;
  let s = `<svg viewBox="0 0 72 84" width="${w}" height="${h}" aria-hidden="true">`;
  if (p.shape === 'box') s += `<path d="M10 16 L56 12 L64 18 L64 80 L18 82 L10 76Z" fill="${c}"/><path d="M56 12 L64 18 L64 80 L56 78Z" fill="${dark}"/><path d="M10 16 L56 12 L64 18 L18 22Z" fill="rgba(255,255,255,.35)"/><path d="M18 22 L18 82" stroke="rgba(0,0,0,.08)"/>` + label;
  if (p.shape === 'bottle') s += `<rect x="26" y="4" width="20" height="10" rx="2" fill="#e9eef0" stroke="#c8d0d4"/><path d="M22 14 h28 q8 6 8 16 v46 q0 6 -6 6 h-32 q-6 0 -6 -6 v-46 q0 -10 8 -16z" fill="${c}"/><path d="M50 14 q8 6 8 16 v46 q0 6 -6 6 h-4 v-68z" fill="${dark}"/><rect x="20" y="20" width="5" height="50" rx="2.5" fill="rgba(255,255,255,.35)"/>` + label;
  if (p.shape === 'tube') s += `<path d="M20 6 h32 l-4 60 h-24z" fill="${c}"/><path d="M44 6 h8 l-4 60 h-6z" fill="${dark}"/><rect x="28" y="66" width="16" height="14" rx="2" fill="#e9eef0" stroke="#c8d0d4"/><path d="M18 6 h36" stroke="#cfd6da" stroke-width="4"/><rect x="24" y="24" width="24" height="16" rx="2" fill="#fff" opacity=".9"/><rect x="27" y="28" width="16" height="3" rx="1.5" fill="${c}"/>`;
  if (p.shape === 'spray') s += `<rect x="31" y="2" width="10" height="16" rx="4" fill="#e9eef0" stroke="#c8d0d4"/><rect x="26" y="18" width="20" height="6" rx="2" fill="#d9e1e4"/><rect x="20" y="24" width="32" height="56" rx="8" fill="${c}"/><rect x="44" y="24" width="8" height="56" rx="4" fill="${dark}"/><rect x="24" y="40" width="24" height="18" rx="2" fill="#fff" opacity=".9"/><rect x="27" y="44" width="16" height="3" rx="1.5" fill="${c}"/>`;
  if (p.shape === 'sachet') s += `<path d="M12 14 h48 v62 h-48z" fill="${c}"/><path d="M12 14 h48 v6 h-48z M12 70 h48 v6 h-48z" fill="rgba(255,255,255,.4)"/>` + label;
  return s + '</svg>';
};
