#!/usr/bin/env node
/* بيحدّث <lastmod> في sitemap.xml لكل صفحة: تاريخ آخر commit غيّر الملفات اللي الصفحة دي معمولة منها
   (بتوقيت السعودية). بيشتغل لوحده في النشر (.github/workflows/deploy.yml) قبل ما الموقع يترفع،
   وتقدر تشغّله بإيدك: node tools/sitemap.js
   لو ضفت صفحة جديدة للـ sitemap، ضيف ملفاتها في PAGES هنا، وإلا السكريبت بيوقف. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const file = path.join(root, "sitemap.xml");

/* الصفحة الرئيسية بتتغير بالكود والنصوص كمان، مش بالـ HTML بس */
const HOME = ["assets/app.js", "assets/app.css", "assets/data.js"];
const PAGES = {
  "/": ["index.html", ...HOME],
  "/en/": ["en/index.html", ...HOME],
  "/privacy": ["privacy.html"],
  "/en/privacy": ["en/privacy.html"],
  "/credits": ["credits.html"],
  "/en/credits": ["en/credits.html"],
  "/changelog": ["changelog.html", "assets/changelog.js"],
  "/en/changelog": ["en/changelog.html", "assets/changelog.js"]
};

function lastDate(files) {
  const out = execFileSync("git", ["log", "-1", "--format=%cd", "--date=short-local", "--", ...files], {
    cwd: root, encoding: "utf8", env: { ...process.env, TZ: "Asia/Riyadh" }
  }).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(out)) throw new Error("مالقيتش تاريخ commit لـ " + files.join(", ") + " (النشر محتاج fetch-depth: 0)");
  return out;
}

let s = fs.readFileSync(file, "utf8");
let n = 0;
s = s.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
  const loc = (block.match(/<loc>https:\/\/taqtaqa\.com([^<]*)<\/loc>/) || [])[1];
  if (loc === undefined || !PAGES[loc]) { console.error("صفحة في sitemap.xml مش متعرّفة في tools/sitemap.js: " + loc); process.exit(1); }
  n++;
  return block.replace(/<lastmod>[^<]*<\/lastmod>/, "<lastmod>" + lastDate(PAGES[loc]) + "</lastmod>");
});
fs.writeFileSync(file, s);
console.log("اتحدّث sitemap.xml: " + n + " صفحة");
