# راهنمای کامل انتشار و مدیریت سایت (فارسی)

## ۰. وضعیت فعلی (چه چیزهایی هنوز Placeholder است)
- ایمیل وارد شده است. لینک LinkedIn بر اساس Username ساخته شده؛ حتماً بازش کنید و اگر آدرس فرق دارد در `config.js` اصلاح کنید.
- Stack Overflow: لینک واقعی شامل شماره کاربری است (مثل `/users/123456/نام`). فعلاً فقط Username نمایش داده می‌شود؛ بعد از دریافت لینک، `url` را پر کنید.
- Hamyar: تصویر، تکنولوژی‌ها، امکانات، لینک GitHub و دانلود هنوز خالی است (در `js/projects.js`).
- تصویر اشتراک‌گذاری لینک: فایل `assets/images/og-image.png` (۱۲۰۰×۶۳۰) را خودتان اضافه کنید.
- Favicon به‌صورت `favicon.svg` است و در مرورگرهای مدرن کار می‌کند.
- Discord: فقط Username نمایش داده می‌شود و لینک ساخته نشده است.

## ۱. ساخت Repository
1. وارد https://github.com شوید و وارد حساب `amirht1391` شوید.
2. روی **+** بالای صفحه و سپس **New repository** بزنید.
3. نام را دقیقاً بنویسید: `amirht1391.github.io`
4. گزینه **Public** را انتخاب کنید.
5. تیک README و .gitignore را نزنید (فایل‌ها آماده‌اند). روی **Create repository** بزنید.

## ۲. بارگذاری فایل‌ها
### روش اول: رابط وب
1. فایل ZIP را از حالت فشرده خارج کنید.
2. در صفحه Repository روی **uploading an existing file** بزنید.
3. **محتوای داخل پوشه** را بکشید و رها کنید (پوشه‌های css، js، assets و فایل‌های index.html و غیره باید ریشه Repository باشند، نه داخل یک پوشه اضافه).
4. پایین صفحه روی **Commit changes** بزنید.
> پوشه‌های خالی در وب آپلود نمی‌شوند؛ مشکلی نیست.

### روش دوم: Git در ویندوز (PowerShell)
Git را از https://git-scm.com نصب کنید، سپس:
```powershell
cd "C:\مسیر\پوشه\سایت"
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/amirht1391/amirht1391.github.io.git
git push -u origin main
```
- `git init` پوشه را Repository می‌کند.
- `git add .` همه فایل‌ها را آماده ثبت می‌کند.
- `git commit` یک نسخه ذخیره می‌کند.
- `git branch -M main` نام شاخه را main می‌کند.
- `git remote add origin ...` آدرس GitHub را وصل می‌کند.
- `git push -u origin main` فایل‌ها را آپلود می‌کند (در اولین بار ورود به GitHub را می‌خواهد).

### به‌روزرسانی‌های بعدی
```powershell
git add .
git commit -m "Update projects"
git push
```
قبل از شروع کار اگر از چند جا تغییر می‌دهید: `git pull`

## ۳. انتشار روی GitHub Pages
1. در Repository روی **Settings** بزنید.
2. از منوی چپ **Pages** را انتخاب کنید.
3. در **Build and deployment** گزینه **Deploy from a branch** را انتخاب کنید.
4. شاخه **main** و پوشه **/(root)** را بزنید و **Save** کنید.

## ۴. بررسی سایت
- لینک نهایی: `https://amirht1391.github.io` (بالای صفحه Pages هم نمایش داده می‌شود).
- زمان انتشار: معمولاً ۱ تا ۵ دقیقه. وضعیت را در تب **Actions** ببینید.
- مشکل 404: نام Repository دقیقاً `amirht1391.github.io` باشد، Public باشد، `index.html` در ریشه باشد (نه داخل پوشه)، و در Pages شاخه main و root انتخاب شده باشد.
- تغییرات دیده نمی‌شود: ۲ تا ۵ دقیقه صبر کنید و با `Ctrl+F5` صفحه را تازه کنید.
- اگر بخشی خالی است: `F12` و تب Console را باز کنید؛ معمولاً خطای تایپی (ویرجول یا کوتیشن جا افتاده) در `config.js` یا `projects.js` است.

## ۵. نحوه ویرایش و توسعه
همه تغییرات را در یک ویرایشگر متن (مثل VS Code) انجام دهید. در کد از کامنت انگلیسی استفاده کنید.

**اضافه کردن پروژه جدید:** در `js/projects.js` یک بلوک را کپی کنید، بین دو بلوک ویرگول بگذارید و مقادیر را عوض کنید. `featured: true` فقط برای پروژه برجسته.

**تغییر تصویر پروژه:** تصویر را در `assets/images/` بگذارید (مثلاً `hamyar.png`، بهتر است زیر ۳۰۰ کیلوبایت و با فرمت WebP یا PNG) و بنویسید `image: "assets/images/hamyar.png"`.

**ویرایش About:** در `js/config.js` آرایه `about` (هر خط یک پاراگراف).

**مهارت جدید:** در `skills` به آرایه `items` همان دسته مورد نظر یک متن اضافه کنید. آیکن‌های موجود: code، bolt، window، eye، shield.

**تغییر لینک شبکه اجتماعی:** در `socials` مقدار `url` را عوض کنید. لینک خالی یعنی «Link coming soon».

**ورود ایمیل:** در `config.js` بنویسید `email: "you@example.com"`؛ دکمه Copy Email فعال می‌شود.

**تغییر رنگ و ظاهر:** بالای `css/style.css` در بخش `:root` رنگ‌ها (`--bg`، `--bg2`، `--blue`، `--violet`) هستند.

**تغییر عنوان و توضیح سئو:** در `index.html` تگ‌های `title`، `description` و `og:` را ویرایش کنید.

## ۶. نکات نگهداری
- بعد از هر تغییر، سایت را محلی ببینید: `python -m http.server` و باز کردن http://localhost:8000
- قبل از Commit، لینک‌ها و نمایش موبایل را بررسی کنید (F12 و آیکن موبایل).
- برای بازگشت به نسخه قبل: `git log --oneline` و `git revert <شناسه>`
