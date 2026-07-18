// Each card pairs a REAL architectural drawing with the finished 3D result it
// produces. Hovering morphs the drawing into the built model — Zamad's actual
// CAD-to-BIM workflow. Ordered the way a drawing set reads:
// Plan → Elevation → Section → Structural → detail plans.
export const blueprints = [
  {
    id: 'floor-plan',
    type: 'Floor Plan',
    title: 'Ground Floor Plan',
    scale: '1:100',
    sheet: 'AR-101',
    blueprint: '/assets/drawings/floor-plan-sheet.jpg',
    render: '/assets/renders/living-room.jpg',
  },
  {
    id: 'elevation',
    type: 'Elevation',
    title: 'Front Elevation',
    scale: '1:150',
    sheet: 'AR-201',
    blueprint: '/assets/drawings/architectural-elevation.jpg',
    render: '/assets/models/tower-residential.jpg',
  },
  {
    id: 'section',
    type: 'Section',
    title: 'Building Section A-A',
    scale: '1:150',
    sheet: 'AR-301',
    blueprint: '/assets/drawings/section-elevation.jpg',
    render: '/assets/models/tower-structural-frame.jpg',
  },
  {
    id: 'structural',
    type: 'Structural Plan',
    title: '1st Floor Framing',
    scale: '1:100',
    sheet: 'ST-102',
    blueprint: '/assets/drawings/structural-plan.jpg',
    render: '/assets/models/tower-structural-core.jpg',
  },
  {
    id: 'typical-plan',
    type: 'Floor Plan',
    title: 'Typical Floor Layout',
    scale: '1:100',
    sheet: 'AR-110',
    blueprint: '/assets/drawings/plan-typical-bp.jpg',
    render: '/assets/models/bim-furnished-floor.jpg',
  },
  {
    id: 'unit-plan',
    type: 'Unit Plan',
    title: 'Apartment Unit Plan',
    scale: '1:75',
    sheet: 'AR-125',
    blueprint: '/assets/drawings/plan-unit-bp.jpg',
    render: '/assets/models/bim-apartment-2bhk.jpg',
  },
];
