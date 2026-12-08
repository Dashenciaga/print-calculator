# Launch хийх заавар

## 1. Домэйн холбох

1. Домэйнээ авна (жишээ нь `printcalc.mn`).
2. Vercel → print-calculator → **Settings → Domains → Add**. Домэйнээ бичнэ.
3. Vercel-ийн харуулсан DNS бичлэгийг домэйн зарсан газрынхаа DNS тохиргоонд оруулна:
   - `printcalc.mn` → **A** бичлэг `76.76.21.21`
   - `www` → **CNAME** `cname.vercel-dns.com`
   (Vercel өөр утга харуулбал түүнийг дагана.)
4. Vercel → **Settings → Environment Variables** → `NEXT_PUBLIC_SITE_URL` = `https://printcalc.mn` → **Redeploy**.
5. **Заавал:** Supabase → printcalc-pro → **Authentication → URL Configuration**:
   - **Site URL**: `https://printcalc.mn`
   - **Redirect URLs**-д нэмэх: `https://printcalc.mn/**`, `https://printcalcpro.vercel.app/**`
   Үүнийг хийхгүй бол бүртгэл баталгаажуулах, нууц үг сэргээх имэйлийн холбоос хуучин хаяг руу очно.

## 2. Meta Pixel

1. Meta Events Manager → **Connect data sources → Web** → Pixel үүсгэнэ. 15–16 оронтой **Pixel ID**-г хуулна.
2. Vercel → Environment Variables → `NEXT_PUBLIC_META_PIXEL_ID` = Pixel ID → **Redeploy**.
3. Сайт автоматаар `PageView`, бүртгүүлэхэд `CompleteRegistration` илгээнэ. Events Manager → **Test events** дээр шалгана.

Pixel ID тохируулаагүй бол Pixel огт ачааллахгүй.

## 3. Бааз унтрахгүй байх

Supabase-ийн үнэгүй багц 7 хоног идэвхгүй төслийг зогсоодог. `vercel.json` дахь Cron өдөр бүр
`/api/keepalive`-д хандаж баазыг сэрүүн байлгана. Vercel → **Settings → Cron Jobs** дээр харагдана.
Хэрэглэгч олширвол Supabase Pro ($25/сар) руу шилжвэл энэ асуудал бүрмөсөн арилна, өдөр тутмын нөөц хуулбар нэмэгдэнэ.

## 4. Шалгах жагсаалт

- [ ] `SUPABASE_SERVICE_ROLE_KEY` нь printcalc-pro төслийнх (Pro, админ, үнийн санал ажиллана)
- [ ] `ADMIN_EMAILS`, `PAY_BANK_NAME`, `PAY_ACCOUNT_NUMBER`, `PAY_ACCOUNT_NAME`
- [ ] Gmail SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`
- [ ] Домэйн, `NEXT_PUBLIC_SITE_URL`, Supabase-ийн Site URL
- [ ] `NEXT_PUBLIC_META_PIXEL_ID`
- [ ] GitHub repo-г **Private** болгох (Cera Pro фонтын лиценз)
