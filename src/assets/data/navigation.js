export const navigation = [
  {
    label: 'ABOUT US',
    items: [
      { label: 'About the College' },
      { label: 'Director\'s Message' },
      { label: 'Principal\'s Message' },
      // {
      //   label: 'Affiliation Disclosure',
      //   items: [
      //     { label: 'PPU Affiliation Letter' },
      //     {
      //       label: 'AICTE Approval',
      //       items: [
      //         { label: 'LoA 2024-25' },
      //         { label: 'EoA 2025-26' },
      //         { label: 'EoA 2026-27' },
      //       ],
      //     },
      //   ],
      // },
    ],
  },
  {
    label: 'ACADEMIC & ADMISSION',
    items: [
      { label: 'Syllabus' },
      { label: 'Previous Year Question Papers' },
      {
        label: 'Course Fee',
        items: [
          { label: 'BCA Fee Structure' },
          { label: 'BBA Fee Structure' },
        ],
      },
      { label: 'Admission Process' },
      { label: 'Fee Structure' },
      { label: 'Documents Required' },
      
    ],
  },
  {
    label: 'COURSES',
    items: [
      { label: 'BBA' },
      { label: 'BCA' },
      {
        label: 'Add-On Courses',
        items: [
          { label: 'Add-on Courses-BCA' },
          { label: 'Add-on Courses-BBA' },
        ],
      },
    ],
  },
  { label: 'LIFE AT ARCADE', items: [] },

  { label: 'SPMU DOCS', 
    items: [
      {
        label: 'Affiliation Disclosure',
        items: [
          { label: 'PPU Affiliation Letter' },
          {
            label: 'AICTE Approval',
            items: [
              { label: 'LoA 2024-25' },
              { label: 'EoA 2025-26' },
              { label: 'EoA 2026-27' },
            ],
          },
        ],
      },
    ] },
  { label: 'IQAC', items: [] },
  { label: 'PLACEMENT', items: [] },
  { label: 'MEDIA', items: [] },
  { label: 'NIRF', items: [] },
  { label: 'NOTICE', items: [] },
  { label: 'CONTACT', items: [] },
]

export function getNavigationHref(labels) {
  const path = Array.isArray(labels) ? labels : [labels]
  if (path.at(-1) === 'About the College') return '/about'

  const slug = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `/${path.map(slug).join('/')}`
}

export function getNavigationPages(items = navigation, parentLabels = []) {
  return items.flatMap((item) => {
    const labels = [...parentLabels, item.label]
    return item.items?.length
      ? getNavigationPages(item.items, labels)
      : [{ label: item.label, href: getNavigationHref(labels) }]
  })
}

export const disciplines = ['Bachelor of Computer Applications (B.C.A)', 'Bachelor of Business Administration (B.B.A)']
export const programs = ['Undergraduate', 'Postgraduate', 'Diploma', 'Doctoral']
