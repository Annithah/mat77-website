export const wings = [
  {
    id: 'north-south',
    slug: 'north-south',
    name: 'Wing North South',
    audience: 'For organisations',
    icon: 'briefcase',
    summary:
      'Consultancy and sector services for companies, public bodies and programmes. We help you decide what to do, then stay with you while the work is delivered.',
  },
  {
    id: 'south-north',
    slug: 'south-north',
    name: 'Wing South North',
    audience: 'For students and professionals',
    icon: 'graduation-cap',
    summary:
      'Study and career pathways abroad. We guide you from the first conversation through university choice, applications, visas, travel and arrival.',
  },
]

export function wingById(id) {
  return wings.find((wing) => wing.id === id) || null
}
