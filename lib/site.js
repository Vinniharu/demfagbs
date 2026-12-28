// Single source for company facts. Change a detail here and every page follows.

export const site = {
  name: 'Demfagbs Global Finance & Co. Ltd',
  shortName: 'Demfagbs Global Finance',
  tagline: 'Your Prosperity, Our Priority',
  url: 'https://demfagbs.vercel.app',
  description:
    'Loans and working capital for traders, shop owners and small businesses in Ogun State. ₦100,000 to ₦5,000,000 from a licensed money lender in Magboro.',
};

export const contact = {
  phones: [
    { label: '0802 315 7017', href: 'tel:+2348023157017' },
    { label: '0810 304 6800', href: 'tel:+2348103046800' },
  ],
  whatsapp: '2348023157017',
  email: 'demfagbsglobal@gmail.com',
  address: ['No. 3, Ifelodun Avenue, off Magboro Road', 'Beside Wise Buyers Supermarket', 'Magboro, Ogun State, Nigeria'],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Wise Buyers Supermarket, Ifelodun Avenue, Magboro, Ogun State'),
  hours: [
    { days: 'Monday to Friday', time: '8am to 5pm' },
    { days: 'Saturday', time: '9am to 2pm' },
  ],
  instagram: { label: '@demfagbsglobal', href: 'https://www.instagram.com/demfagbsglobal/' },
  // Add the page address here to turn the name into a link.
  facebook: { label: 'Demfagbs Global Finance', href: null },
};

export const nav = [
  { href: '/services', label: 'Loans' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/investors', label: 'Investors' },
  { href: '/contact', label: 'Contact' },
];

export const credentials = [
  { title: 'Licensed money lender', detail: 'Ogun State' },
  { title: 'Registered cooperative society', detail: 'Group and cooperative lending' },
  { title: 'Incorporated with the CAC', detail: 'Corporate Affairs Commission, Nigeria' },
];

export const loanRange = { min: 100000, max: 5000000 };

export const loanFacts = [
  { label: 'Loan size', value: '₦100,000 to ₦5,000,000' },
  { label: 'Repayment period', value: '7 to 90 days' },
  { label: 'Assessment', value: '48 to 72 hours' },
];

export const businesses = [
  { slug: 'supermarket', name: 'Supermarkets and provision stores', image: '/images/supermarket.jpg', alt: 'Shopper with a trolley between full supermarket shelves in Lagos' },
  { slug: 'fashion', name: 'Fashion and clothing', image: '/images/fabric.jpg', alt: 'Woman arranging stacks of printed fabric on a stall' },
  { slug: 'food', name: 'Food and beverage', image: '/images/grain-market.jpg', alt: 'Traders beside mounds of grain in a covered Lagos market' },
  { slug: 'merchandise', name: 'General merchandise and retail', image: '/images/general-merchandise.jpg', alt: 'Man standing at the front of a shop selling cookware and appliances' },
  { slug: 'enterprise', name: 'Small and medium-scale enterprises', image: '/images/tailor.jpg', position: '50% 22%', alt: 'Tailor working at a cutting table beside a sewing machine' },
];

export const loans = [
  {
    name: 'Weekly loans',
    summary: 'Credit that fits the weekly pace of a shop or market stall.',
    suits: 'Market traders and shop owners who restock often',
  },
  {
    name: 'Short-term loans',
    summary: 'Working capital for stock, seasonal demand or day-to-day running costs, repaid within 7 to 90 days.',
    suits: 'Businesses with a cash gap to cover',
  },
  {
    name: 'MSME loans',
    summary: 'Structured credit for micro, small and medium enterprises, with repayments matched to your cash flow.',
    suits: 'Businesses buying inventory or equipment, or expanding operations',
  },
  {
    name: 'Business growth financing',
    summary: 'Support for the next step, once your business is ready for more than a restock.',
    suits: 'Established businesses planning to expand',
  },
  {
    name: 'Cooperative and group lending',
    summary: 'Shared credit for cooperative societies, trade associations and market groups, with collective repayment.',
    suits: 'Groups that prefer to borrow together',
  },
];

export const additionalServices = [
  'SME business financing',
  'Working-capital support',
  'Trade and inventory finance',
  'Equipment and asset financing support',
  'Business expansion funding',
  'Flexible repayment arrangements',
  'Professional guidance and responsive customer service',
];

export const steps = [
  { title: 'Apply', text: 'Send your details on WhatsApp, call us, or visit the Magboro office.' },
  { title: 'Assessment', text: 'We review your business and cash flow within 48 to 72 hours of receiving complete documents.' },
  { title: 'Approval', text: 'You get the loan terms, interest rate and repayment schedule in writing before you agree.' },
  { title: 'Payout', text: 'Funds go to your account within 48 hours of approval.' },
];

export const documents = [
  {
    who: 'Individual traders',
    items: ['Valid government ID', 'Proof of address', 'Evidence of business activity: a 3-month bank statement or daily sales record'],
  },
  {
    who: 'Registered businesses',
    items: ['Business registration documents', '6-month bank statement', 'Brief business profile'],
  },
];

export const faqs = [
  {
    q: 'How much can I borrow?',
    a: 'From ₦100,000 to ₦5,000,000 for individual traders and small businesses. Group and cooperative loans can be structured differently, depending on what the group needs.',
  },
  {
    q: 'How long does it take?',
    a: 'Assessment takes 48 to 72 hours from when we receive your complete documents. Once you are approved, funds are paid within 48 hours.',
  },
  {
    q: 'What documents do I need?',
    a: 'Individual traders need a valid government ID, proof of address and evidence of business activity, such as a 3-month bank statement or daily sales record. Registered businesses need their registration documents, a 6-month bank statement and a brief business profile.',
  },
  {
    q: 'Do I need collateral?',
    a: 'It depends on the loan size and risk. We offer both secured and guarantor-backed loans. Smaller working capital loans may not need collateral.',
  },
  {
    q: 'What interest will I pay?',
    a: 'Rates depend on the risk of each loan. We show you the full cost before you sign, and repayment runs from 7 to 90 days to suit your cash flow.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'The Lagos-Ibadan Expressway corridor, including Magboro, Arepo, Mowe, Ibafo, Ofada and nearby communities in Ogun State. We are expanding into Lagos.',
  },
];

export const roadmap = [
  {
    year: '2027',
    title: 'Reach more businesses',
    items: ['Loans to over 20,000 MSMEs across Ogun State', 'A physical branch in Lagos State', '₦5 billion in cumulative loans disbursed'],
  },
  {
    year: '2029',
    title: 'Microfinance Bank licence',
    items: ['Acquire a full licence from the Central Bank of Nigeria', 'Offer a wider range of deposit and credit products'],
  },
  {
    year: '2031',
    title: 'Three-state presence',
    items: ['Branches across Lagos, Ogun and Oyo States', 'Mobile-first lending for faster payouts'],
  },
];

export const projections = [
  { value: '₦30 billion', label: 'Total debt capacity' },
  { value: '₦25 billion', label: 'Cumulative loans disbursed' },
  { value: '₦8 billion', label: 'Annual interest income' },
  { value: '₦4 billion', label: 'Annual profit before tax' },
];

export function whatsappLink(message) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
