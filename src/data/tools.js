// Software toolkit — accent colors approximate each brand.
export const tools = [
  { name: 'Revit', role: 'BIM Authoring', level: 95, color: '#3E7EE5' },
  { name: 'AutoCAD', role: '2D Drafting', level: 92, color: '#E23A2E' },
  { name: 'Navisworks', role: 'Clash Detection', level: 88, color: '#F2B03D' },
  { name: 'Civil 3D', role: 'Site & Grading', level: 80, color: '#5AB85A' },
  { name: 'SketchUp', role: '3D Concept', level: 85, color: '#E86A34' },
  { name: 'Lumion', role: 'Rendering', level: 82, color: '#2FB3C4' },
  { name: '3ds Max', role: 'Modeling', level: 78, color: '#37A5A0' },
  { name: 'V-Ray', role: 'Visualization', level: 80, color: '#0F62A6' },
  { name: 'STAAD Pro', role: 'Structural', level: 74, color: '#8B5CF6' },
  { name: 'ETABS', role: 'Analysis', level: 72, color: '#EF476F' },
];

// Emphasis primary chips used in the hero floating cards.
export const heroTools = ['AutoCAD', 'Revit', 'Navisworks'];

export const workflow = [
  {
    step: '01',
    title: 'Concept',
    desc: 'Brief, references and spatial intent translated into an initial design direction.',
  },
  {
    step: '02',
    title: 'CAD Planning',
    desc: 'Accurate 2D plans, elevations and sections drafted in AutoCAD to fix the geometry.',
  },
  {
    step: '03',
    title: 'BIM & 3D Modeling',
    desc: 'CAD-to-BIM in Revit — structure, architecture and MEPF built into one coordinated model.',
  },
  {
    step: '04',
    title: 'Rendering',
    desc: 'Materials, lighting and cameras set in Lumion / V-Ray for photoreal visualization.',
  },
  {
    step: '05',
    title: 'Construction',
    desc: 'Clash-free documentation and BOQ handed off — ready to build on site.',
  },
];

export const stats = [
  { value: 25, suffix: '+', label: 'Projects Modeled' },
  { value: 10, suffix: '+', label: 'Floor Plans' },
  { value: 15, suffix: '+', label: '3D Designs' },
  { value: 100, suffix: '%', label: 'Clash-Free Delivery' },
];