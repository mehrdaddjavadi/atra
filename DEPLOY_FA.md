# راهنمای انتشار وب‌سایت آترا روی atrasec.ir

## وضعیت دامنه
مالکیت `atrasec.ir` در حساب GitHub با موفقیت Verified شده است. این تأیید فقط مالکیت دامنه را برای حساب GitHub اثبات می‌کند و به‌معنی اتصال DNS به GitHub Pages نیست.

## ۱. تنظیم GitHub Pages
1. مخزن `mehrdaddjavadi/atra` را باز کنید.
2. وارد Settings → Pages شوید.
3. در بخش Build and deployment، منبع انتشار را روی Deploy from a branch قرار دهید.
4. Branch را `main` و Folder را `/(root)` انتخاب کنید.
5. در Custom domain مقدار `atrasec.ir` را ثبت کنید و Save بزنید.
6. بررسی کنید فایل `CNAME` در ریشه مخزن وجود داشته باشد و فقط شامل `atrasec.ir` باشد.

## ۲. تنظیم رکوردهای DNS در ClouDNS
در Zone مربوط به `atrasec.ir` این رکوردها را اضافه کنید:

| Type | Host / Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | mehrdaddjavadi.github.io |

در صورت استفاده از IPv6، رکوردهای AAAA رسمی GitHub Pages نیز قابل افزودن‌اند:

| Type | Host / Name | Value |
|---|---|---|
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

نکات مهم:
- رکورد CNAME برای `www` باید مستقیماً به `mehrdaddjavadi.github.io` اشاره کند؛ مسیر مخزن `/atra` را وارد نکنید.
- رکورد TXT تأیید GitHub را حذف نکنید.
- رکوردهای NS و تنظیمات Name Server در پنل ثبت‌کننده دامنه را تغییر ندهید، مگر آنکه عمداً قصد تغییر DNS provider را داشته باشید.
- پیش از حذف یا ویرایش هر رکورد موجود A، AAAA یا CNAME، مقدار آن را بررسی کنید؛ ممکن است سرویس دیگری به آن وابسته باشد.
- برای این وب‌سایت رکورد MX، SPF یا DKIM لازم نیست. این موارد فقط برای راه‌اندازی ایمیل روی دامنه هستند.
- از رکورد wildcard مانند `*.atrasec.ir` استفاده نکنید.
- اگر CAA فعال است، صدور گواهی GitHub Pages باید برای `letsencrypt.org` مجاز باشد.

## ۳. بررسی انتشار و HTTPS
1. تغییرات DNS ممکن است تا ۲۴ ساعت برای انتشار کامل زمان نیاز داشته باشند.
2. در Settings → Pages وضعیت DNS را بررسی کنید.
3. پس از آنکه گواهی HTTPS آماده شد، گزینه Enforce HTTPS را فعال کنید.
4. هر دو نشانی زیر را بررسی کنید:
   - `https://atrasec.ir`
   - `https://www.atrasec.ir`
5. یکی از آن‌ها باید به دامنه اصلی هدایت شود.

## ۴. راستی‌آزمایی DNS در ویندوز
در PowerShell اجرا کنید:

```powershell
Resolve-DnsName atrasec.ir -Type A
Resolve-DnsName www.atrasec.ir -Type CNAME
Resolve-DnsName atrasec.ir -Type TXT
```

خروجی رکوردهای A باید چهار IP رسمی GitHub Pages و رکورد www باید `mehrdaddjavadi.github.io` را نشان دهد.

## ۵. محصولات صنعتی
صفحه `industrial.html` راهکار ATRA Sentinel OT را معرفی می‌کند. این صفحه گواهی IEC 62443، تأیید سازنده یا استقرار عملیاتی روی PLC مشخصی را ادعا نمی‌کند. هر ادعای سازگاری و عملکرد باید پس از آزمون همان تجهیز و سایت به‌روزرسانی شود.
