/* نسخة الكاش: بتحسب بصمة من محتوى الملفات وتكتبها في اللينكات جوه الصفحات.
   شغّله قبل كل رفع:  node bust.mjs
   بيضمن إن أي تعديل في أي ملف بيغيّر اللينك، فالموبايل بيجيب النسخة الجديدة. */
import fs from 'node:fs';
import crypto from 'node:crypto';

const ASSETS = ['styles.css', 'app.js', 'people.js', 'media.js', 'story.js'];
const PAGES = ['index.html', 'story.html'];

const h = crypto.createHash('sha256');
for (const f of ASSETS) h.update(fs.readFileSync(f));
const v = h.digest('hex').slice(0, 8);

for (const page of PAGES) {
  let s = fs.readFileSync(page, 'utf8');
  s = s.replace(/(href="styles\.css)(\?v=[A-Za-z0-9]+)?(")/g, `$1?v=${v}$3`);
  s = s.replace(/(src="(?:app|people|media|story)\.js)(\?v=[A-Za-z0-9]+)?(")/g, `$1?v=${v}$3`);
  fs.writeFileSync(page, s);
}

console.log('version', v);
