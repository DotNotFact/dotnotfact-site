# Сайт: дизайн-система и визуальное ревью

## Токены (src\app\globals.css, шапка файла)

- Основа: чёрный/белый (bg, surface, ink, text, muted, line), темы - `prefers-color-scheme` + `[data-theme]`.
- Акценты: `--rust` (AI Studio/Исток), `--cs` (C#), `--ai` (ИИ). Главный - rust.
- Геометрия: `--radius: 8px` (0.5rem), шкала отступов `--s1..--s8` = 4..64.
- Стекло: `--glass: blur(14px) saturate(120%)` + `.glass`/`.bar__block` (в `glass.css`).

## Файлы

| Файл | Что |
|---|---|
| `src\app\globals.css` | токены и базовая вёрстка (1217+ строк) |
| `src\app\glass.css` | стекло, шапка-блоки, hero-сетка, 3D-конвейер, tech-slider, принципы, scroll-fx |
| `src\sections.ts` | данные новых секций (этапы пайплайна, стек, принципы) |
| `src\content.ts` | тексты страницы (правится владельцем) |
| `src\lib\style.ts` | типизированные CSS-переменные (`CSSVars`) |
| `src\components\` | FlipCard, Icon, Logo, Motion, Cat, PipelineConveyor, TechSlider, ScrollFX |

## Визуальное ревью (скриншоты)

```bash
# 1) собрать статику и поднять её любым http-сервером
pnpm build
python -m http.server 3005 --directory out
# 2) снять снимки (Playwright; путь к нему - в скрипте)
node scripts\shot.cjs
```
Снимки складываются в `shots\` (игнорируются гитом): ширина 1280/768/375, тёмная и светлая темы, плюс секции `#pipeline` и `#tech` на широкой.

Правило: визуальная правка без снимка «до/после» не считается проверенной.

## Сборка

`output: export` - сайт собирается в `out\` (статика для GitHub Pages); `next start` не работает, обслуживать `out\` любым сервером. basePath задаётся `PAGES_BASE_PATH` только в CI.
