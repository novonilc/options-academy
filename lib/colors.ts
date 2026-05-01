export const COLORS = {
  purple: { bg: '#EEEDFE', border: '#534AB7', text: '#3C3489', mid: '#7F77DD' },
  teal:   { bg: '#E1F5EE', border: '#1D9E75', text: '#085041', mid: '#5DCAA5' },
  coral:  { bg: '#FAECE7', border: '#D85A30', text: '#712B13', mid: '#F0997B' },
  amber:  { bg: '#FAEEDA', border: '#BA7517', text: '#633806', mid: '#EF9F27' },
  pink:   { bg: '#FBEAF0', border: '#D4537E', text: '#72243E', mid: '#ED93B1' },
  blue:   { bg: '#E6F1FB', border: '#185FA5', text: '#0C447C', mid: '#85B7EB' },
  gray:   { bg: '#F1EFE8', border: '#5F5E5A', text: '#444441', mid: '#B4B2A9' },
  green:  { bg: '#EAF3DE', border: '#3B6D11', text: '#27500A', mid: '#97C459' },
} as const

export type ColorKey = keyof typeof COLORS
export type ColorSet = typeof COLORS[ColorKey]
