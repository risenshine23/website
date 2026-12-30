export const business = {
  shortName: 'Rise N’ Shine',
  fullName: 'Rise N’ Shine Exterior Gutter & Window Cleaning LLC',
  area: 'We serve Green Bay and all surrounding areas',
  phone: { number: '+19206092978', display: '(920) 609-2978' },
  email: 'risenshinellc23@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=100095638897874',
} as const

export const navigation = [
  { id: 'where-we-serve', label: 'Where we serve' },
  { id: 'services', label: 'Services' },
  { id: 'showcase', label: 'Our work' },
  { id: 'contact', label: 'Contact' },
] as const

export function photo(filename: string) {
  return `${import.meta.env.BASE_URL}photos/${filename}.jpg`
}
