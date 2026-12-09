export const INFO = {
  name: 'Yallah',
  tagline: 'Middle Eastern Express',
  phone: '(586) 540-2258',
  phoneHref: 'tel:+15865402258',
  address: ['44500 Garfield Road', 'Clinton Township, Michigan 48038'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=44500+Garfield+Road+Clinton+Township%2C+Michigan+48038',
  orderOnline: 'https://www.yallahexpress.net',
  orderOnlineLabel: 'www.YallahExpress.net',
  instagram: { handle: 'yallah_express', href: 'https://www.instagram.com/yallah_express' },
  // TODO: swap in the page's direct URL.
  facebook: { handle: 'Yallah Express', href: 'https://www.facebook.com/search/top?q=Yallah%20Express' },
  delivery: ['Uber Eats', 'DoorDash', 'Grubhub'],
  timeZone: 'America/Detroit',
  // 0 = Sunday. open/close in 24h minutes; null = closed.
  hours: [
    { day: 'Sunday', short: 'Sun', open: 11 * 60, close: 18 * 60 },
    { day: 'Monday', short: 'Mon', open: null, close: null },
    { day: 'Tuesday', short: 'Tue', open: 11 * 60, close: 20 * 60 },
    { day: 'Wednesday', short: 'Wed', open: 11 * 60, close: 20 * 60 },
    { day: 'Thursday', short: 'Thu', open: 11 * 60, close: 20 * 60 },
    { day: 'Friday', short: 'Fri', open: 11 * 60, close: 20 * 60 },
    { day: 'Saturday', short: 'Sat', open: 11 * 60, close: 20 * 60 },
  ],
}
