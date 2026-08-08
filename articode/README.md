# ARTICODE — موقع الأكاديمية

## هيكل المشروع
```
articode/
├── index.html      # الرئيسية (Hero + التسجيل)
├── courses.html    # الكورسات
├── portfolio.html  # أعمالنا
├── about.html      # من نحن
├── contact.html    # تواصل معنا
├── css/style.css
└── js/
    ├── script.js   # اللودر، الخلفية المتحركة، الفورم، الفلتر
    └── footer.js   # الفوتر المشترك بين كل الصفحات
```

افتح `index.html` مباشرة في المتصفح للمعاينة، أو ارفع المجلد كامل على **Netlify** أو **Vercel** للنشر (Drag & Drop كافي، مفيش build step).

## ربط فورم التسجيل بـ Google Sheets

1. افتح [Google Sheets](https://sheets.google.com) واعمل شيت جديد، وسمّي أول 4 أعمدة:
   `Name | Phone | Course | Date`
2. من قائمة **Extensions → Apps Script**، امسح الكود الموجود والصقه بدل منه:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([data.name, data.phone, data.course, data.date]);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. من **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. اضغط Deploy وانسخ الـ **Web app URL** اللي هيظهر.
5. افتح `js/script.js` وحط الرابط مكان القيمة دي في أول سطر:

```javascript
const SHEET_ENDPOINT = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
```

كده كل تسجيل من الفورم هيتحفظ سطر جديد في الشيت أوتوماتيك. لحد ما تحط الرابط، الفورم بيشتغل عادي ويحفظ البيانات مؤقتاً في المتصفح (localStorage) عشان محدش يضيع.

## ملاحظات
- الموقع RTL بالكامل ومبني بـ HTML/CSS/JS خام من غير أي framework أو build step.
- الخطوط والأيقونات من Google Fonts وFont Awesome (CDN)، والأنيميشن عند التمرير من مكتبة AOS (CDN).
- الألوان والتصميم قابلين للتعديل من متغيرات `:root` في أول ملف `css/style.css`.
