// Supabase-ийн англи алдааг хэрэглэгчид ойлгомжтой монгол мессеж болгоно
const MAP = [
  [/invalid login credentials/i, 'И-мэйл эсвэл нууц үг буруу байна.'],
  [/email not confirmed/i, 'И-мэйлээ баталгаажуулаагүй байна. Ирсэн захидлын холбоосыг дарна уу.'],
  [/already registered|already been registered|user already exists/i, 'Энэ и-мэйлээр бүртгэл үүссэн байна. Нэвтэрнэ үү.'],
  [/password should be at least|password.*(short|length)/i, 'Нууц үг хамгийн багадаа 6 тэмдэгт байна.'],
  [/invalid email|unable to validate email|email address .* is invalid/i, 'И-мэйл хаяг буруу байна.'],
  [/rate limit|too many requests|security purposes/i, 'Хэт олон оролдлого хийлээ. Хэдэн минут хүлээгээд дахин оролдоно уу.'],
  [/failed to fetch|network/i, 'Сүлжээний алдаа гарлаа. Интернэтээ шалгаад дахин оролдоно уу.'],
]

export function authError(error) {
  const msg = error?.message || ''
  for (const [re, mn] of MAP) if (re.test(msg)) return mn
  return 'Алдаа гарлаа. Дахин оролдоно уу.'
}
