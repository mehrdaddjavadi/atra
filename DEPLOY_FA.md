# راهنمای انتشار وب‌سایت آترا

## فعال‌سازی اولیه Pages
1. مخزن عمومی \`mehrdaddjavadi/atra\` را باز کنید.
2. Settings → Pages را باز کنید.
3. در Build and deployment، گزینه Deploy from a branch را انتخاب کنید.
4. Branch را \`main\` و Folder را \`/(root)\` قرار دهید.
5. Save را بزنید. پس از انتشار، نشانی پروژه \`https://mehrdaddjavadi.github.io/atra/\` خواهد بود.

## دامنه اختصاصی
فعلاً فایل CNAME عمداً اضافه نشده است. پس از تکمیل ثبت و انتشار DNS:
1. در حساب GitHub به Settings → Pages بروید و دامنه atrasec.ir را با TXT challenge تأیید کنید.
2. در تنظیمات Pages مخزن، Custom domain را روی atrasec.ir قرار دهید.
3. رکوردهای A و CNAME رسمی GitHub Pages را در Zone دامنه ClouDNS تنظیم کنید.
4. پس از تأیید DNS، Enforce HTTPS را فعال کنید.
5. رکورد TXT تأیید GitHub و چهار رکورد NS ایرنیک را حفظ کنید.

## رکوردهای GitHub Pages برای دامنه ریشه
- A @ → 185.199.108.153
- A @ → 185.199.109.153
- A @ → 185.199.110.153
- A @ → 185.199.111.153
- CNAME www → mehrdaddjavadi.github.io

مقادیر را پیش از اتصال نهایی با مستندات رسمی GitHub Pages تطبیق دهید. از ایجاد CNAME تا زمانی که GitHub دامنه را تأیید نکرده خودداری کنید.
