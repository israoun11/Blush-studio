export const heroFields = [
  {
    name: 'heading', label: 'Main heading', max: 80, required: true,
    hint: 'Put a word between *asterisks* to show it in the script style, e.g. TURN UP *the* HEAT.',
  },
  { name: 'supportingText', label: 'Supporting text', type: 'textarea', rows: 3, max: 200 },
  { name: 'ctaLabel', label: 'Button label', max: 30, required: true },
  {
    name: 'ctaLink', label: 'Button destination', required: true,
    hint: 'A section such as #membership or #classes, or a full link starting with https://',
  },
];

export const aboutFields = [
  { name: 'title', label: 'Section title', max: 60, required: true },
  {
    name: 'description', label: 'Description', type: 'textarea', rows: 9, max: 1200,
    hint: 'Leave a blank line between paragraphs. The first paragraph is shown as the short intro.',
  },
];

export const settingsFields = [
  { name: 'studioName', label: 'Studio name', max: 40, required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone number', max: 30 },
  { name: 'address', label: 'Address', max: 200 },
  { name: 'instagramUrl', label: 'Instagram URL', type: 'url', hint: 'For example https://instagram.com/yourstudio' },
  { name: 'footerDescription', label: 'Footer description', type: 'textarea', rows: 3, max: 300 },
];

export const classFields = [
  { name: 'name', label: 'Class name', max: 60, required: true },
  { name: 'level', label: 'Level', type: 'select', options: ['Beginner', 'Intermediate', 'Advanced', 'All levels'] },
  { name: 'description', label: 'Description', type: 'textarea', rows: 4, max: 500 },
  { name: 'ctaLabel', label: 'Button label', max: 30 },
];
export const classDefaults = { name: '', level: 'Beginner', description: '', ctaLabel: 'Join the class' };

export const testimonialFields = [
  { name: 'name', label: 'Customer name', max: 60, required: true },
  { name: 'review', label: 'Review', type: 'textarea', rows: 4, max: 400, required: true },
  { name: 'rating', label: 'Stars', type: 'select', options: [5, 4, 3, 2, 1] },
];
export const testimonialDefaults = { name: '', review: '', rating: 5 };

export const planFields = [
  { name: 'name', label: 'Plan name', max: 60, required: true },
  { name: 'price', label: 'Price', max: 40, hint: 'Shown exactly as typed, e.g. 120 TND / month' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3, max: 300 },
  { name: 'includes', label: 'Included classes and perks', type: 'lines', hint: 'One item per line, up to 10.' },
  { name: 'ctaLabel', label: 'Button label', max: 30 },
  { name: 'featured', label: 'Featured plan (shows the “Best value” badge)', type: 'checkbox' },
];
export const planDefaults = { name: '', price: '', description: '', includes: [], ctaLabel: 'Join today', featured: false };
