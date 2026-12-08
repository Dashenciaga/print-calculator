// Сайтын үндсэн хаяг. Домэйн авсны дараа Vercel-д NEXT_PUBLIC_SITE_URL=https://таны-домэйн.mn гэж тохируулна.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://printcalcpro.vercel.app').replace(/\/+$/, '')
