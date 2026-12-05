# Шаг 2. Работа на своём компьютере (для задач посложнее)

Для портфолио это **не нужно** — хватит браузера. Это для тех, кто берёт задачу
из Issues (галерея, лайки, главная) или делает свою страницу с ИИ.

## Установка (один раз)

1. **GitHub Desktop** — программа, которая заменяет команды git кнопками:
   https://desktop.github.com → установи → **Sign in to GitHub.com** своим аккаунтом.
2. **VS Code** — редактор кода: https://code.visualstudio.com
3. **Python** (нужен, чтобы запускать сайт у себя): https://www.python.org/downloads
   При установке на Windows поставь галочку **Add Python to PATH**.
4. **Node.js** (для сборки списка портфолио): https://nodejs.org — кнопка LTS.

## Скачать репозиторий (один раз)

GitHub Desktop → **File → Clone repository** → найди `tishkaklar_va_Odil` →
**Clone**. На компьютере появится папка с сайтом.

## Каждый раз, когда садишься работать

1. В GitHub Desktop вверху **Current branch** → должно быть **main** →
   нажми **Fetch origin** / **Pull origin** (забрать свежую версию).
2. **Current branch → New branch** → имя `ТВОЙ-ID-что-делаешь`,
   например `ali-likes` → **Create branch**.
3. **Open in Visual Studio Code** — работаешь (сам или с ИИ).
   ИИ первым сообщением скажи: **«Прочитай AGENTS.md и следуй правилам»**.
4. Проверь сайт у себя. В VS Code: **Terminal → New Terminal**, напиши:

   ```
   node scripts/build-list.mjs
   python -m http.server 8000
   ```

   Открой в браузере http://localhost:8000. Остановить сервер — `Ctrl+C`.
   (Двойной клик по `index.html` **не работает** — так задумано.)
5. Всё работает? В GitHub Desktop слева видно, что ты поменял. Внизу
   напиши, что сделал → **Commit to ali-likes** → **Publish branch** →
   **Create Pull Request** (откроется браузер) → **Create pull request**.
6. Учитель проверит. Если просят исправить — исправь в той же ветке,
   **Commit** → **Push origin**. Pull Request обновится сам.

## Правила

- Перед работой — всегда **Pull** в main и **новая ветка**.
- Взял задачу в Issues — напиши там «беру».
- Меняй только файлы своей задачи. Если ИИ поменял чужие файлы — отмени это:
  в GitHub Desktop правый клик по файлу → **Discard changes**.
- Не понимаешь, что написал ИИ, — спроси его «объясни этот код простыми словами».
