// Собирает portfolio/list.json из всех portfolio/<id>/profile.json.
// Запуск: node scripts/build-list.mjs          — собрать
//         node scripts/build-list.mjs --check  — только проверить (для GitHub)
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const DIR = "portfolio";
const checkOnly = process.argv.includes("--check");
const errors = [];
const list = [];

for (const id of readdirSync(DIR).sort()) {
  const folder = join(DIR, id);
  if (id.startsWith("_") || !statSync(folder).isDirectory()) continue;
  if (!/^[a-z0-9-]+$/.test(id)) {
    errors.push(`${folder}: имя папки только маленькие латинские буквы, цифры и "-"`);
    continue;
  }
  const file = join(folder, "profile.json");
  if (!existsSync(file)) { errors.push(`${folder}: нет profile.json`); continue; }

  let p;
  try { p = JSON.parse(readFileSync(file, "utf8")); }
  catch (e) { errors.push(`${file}: ошибка в JSON — ${e.message}`); continue; }
  if (!p.name || typeof p.name !== "string") { errors.push(`${file}: нет поля "name"`); continue; }

  for (const f of readdirSync(folder)) {
    const size = statSync(join(folder, f)).size;
    if (/\.(png|jpe?g|gif|webp)$/i.test(f) && size > 300 * 1024)
      errors.push(`${folder}/${f}: картинка ${Math.round(size / 1024)} КБ, нужно до 300 КБ`);
  }

  const avatar = p.avatar && existsSync(join(folder, p.avatar)) ? `${id}/${p.avatar}` : null;
  list.push({
    id,
    name: p.name,
    class: p.class ?? "",
    about: p.about ?? "",
    avatar,
    skills: Array.isArray(p.skills) ? p.skills : [],
    hasCustomPage: existsSync(join(folder, "index.html")),
  });
}

if (errors.length) {
  console.error("❌ Нашлись ошибки:\n- " + errors.join("\n- "));
  // При проверке Pull Request — ошибка. При публикации сайта сломанные
  // портфолио просто пропускаются, чтобы чужая ошибка не ломала весь сайт.
  if (checkOnly) process.exit(1);
  console.error("⚠️ Эти портфолио пропущены, остальной сайт публикуется.");
}
if (!checkOnly) writeFileSync(join(DIR, "list.json"), JSON.stringify(list, null, 2) + "\n");
console.log(`✅ Портфолио: ${list.length}${checkOnly ? " (проверка)" : " → portfolio/list.json"}`);
