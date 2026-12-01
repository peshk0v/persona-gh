import { about, AUTO_ICONS, buttons, card, credit, hero, levels, links, now, projectList, projectView, quote, SITE_URL, socials, stack, stats, streak, timeline, wave } from "./blocks";
import { esc } from "./kit";
import { getTheme } from "./themes";
import type { BlockId, Config, Data, Icons, Lang } from "./types";

export * from "./types";
export { palette } from "./palette";
export { getTheme, THEMES, THEME_IDS } from "./themes";
export type { Theme } from "./themes";
export { REPO_URL, SITE_URL } from "./blocks";

export const BLOCKS: BlockId[] = ["hero", "socials", "about", "now", "stack", "levels", "timeline", "projects", "links", "quote", "stats", "streak", "wave", "buttons"];

// Default layout: the "showcase" template, with the remaining blocks parked in the tray.
const SHOWCASE: BlockId[] = ["hero", "socials", "now", "projects", "stack", "links", "wave", "buttons"];

// Defaults
export function defaults(login: string, lang: Lang): Config {
  const ru = lang === "ru";
  return {
    version: 1,
    login,
    seed: "#5C7CFF",
    seedFromAvatar: false,
    theme: "minimalism",
    scheme: "tonalSpot",
    motion: true,
    iconFill: true,
    order: [...SHOWCASE, ...BLOCKS.filter((b) => !SHOWCASE.includes(b))],
    hidden: [...BLOCKS.filter((b) => !SHOWCASE.includes(b))],
    hero: {
      greeting: ru ? "Привет, я" : "Hi, I'm",
      name: "",
      subtitle: ru ? "Делаю интерфейсы и небольшие полезные утилиты." : "I build interfaces and small useful tools.",
      typing: true,
      avatarShape: "cookie12",
      chips: [
        { icon: "location_on", label: ru ? "Земля" : "Earth" },
        { icon: "code", label: "TypeScript · Python" },
      ],
    },
    about: {
      title: ru ? "Обо мне" : "About me",
      items: [
        { icon: "person", label: ru ? "Разработчик и дизайнер" : "Developer and designer" },
        { icon: "code", label: ru ? "В основном фронтенд" : "Mostly frontend" },
        { icon: "palette", label: ru ? "Люблю Material Design" : "Into Material Design" },
      ],
    },
    now: {
      title: ru ? "Сейчас" : "Now",
      items: [
        { icon: "rocket_launch", label: ru ? "Делаю" : "Building", text: ru ? "persona-gh и небольшие десктопные утилиты" : "persona-gh and a few small desktop tools" },
        { icon: "school", label: ru ? "Учу" : "Learning", text: ru ? "Rust и моушн-дизайн" : "Rust and motion design" },
        { icon: "auto_stories", label: ru ? "Читаю" : "Reading", text: ru ? "Refactoring UI" : "Refactoring UI" },
        { icon: "schedule", label: ru ? "Часовой пояс" : "Timezone", text: ru ? "UTC+3, отвечаю вечером" : "UTC+3, replies in the evening" },
      ],
    },
    levels: {
      title: ru ? "Компетенции" : "Skills",
      items: [
        { icon: "code", label: "TypeScript", value: 90 },
        { icon: "palette", label: ru ? "Дизайн-системы" : "Design systems", value: 80 },
        { icon: "terminal", label: "Rust", value: 55 },
      ],
    },
    timeline: {
      title: ru ? "Путь" : "Timeline",
      items: [
        { meta: "2026", label: "persona-gh", text: ru ? "Открытый генератор профилей с одиннадцатью темами." : "Open-source profile generator with eleven themes." },
        { meta: "2024", label: ru ? "Фронтенд в продуктовой команде" : "Frontend in a product team", text: ru ? "Дизайн-системы и интерфейсы для тысяч людей." : "Design systems and interfaces used by thousands." },
        { meta: "2021", label: ru ? "Первый публичный проект" : "First public project", text: ru ? "Маленькая утилита, из которой выросла привычка выпускать." : "A small tool that grew into a habit of shipping." },
      ],
    },
    links: {
      title: ru ? "Материалы" : "Writing",
      items: [
        { meta: "2026", label: ru ? "Как устроены одиннадцать тем" : "How the eleven themes are built", url: "https://example.com" },
        { meta: "2025", label: ru ? "Карточки, которые переживают тёмную тему" : "Designing cards that survive dark mode", url: "https://example.com" },
      ],
    },
    quote: {
      text: ru ? "Сначала работает, потом правильно, потом быстро." : "Make it work, make it right, make it fast.",
      author: "Kent Beck",
    },
    stack: {
      title: ru ? "Стек" : "Tech stack",
      groups: [
        { title: "Main", items: [{ icon: "brand:typescript", label: "TypeScript" }, { icon: "brand:react", label: "React" }, { icon: "brand:python", label: "Python" }] },
        { title: "Tools", items: [{ icon: "brand:git", label: "Git" }, { icon: "brand:figma", label: "Figma" }, { icon: "brand:githubactions", label: "GitHub Actions" }] },
      ],
    },
    projects: {
      source: "pinned",
      repos: [],
      overrides: {},
      empty: ru ? "Описания пока нет." : "No description yet.",
      fork: "Fork",
    },
    stats: {
      title: ru ? "Активность на GitHub" : "GitHub activity",
      stars: ru ? "Звёзд получено" : "Stars earned",
      contributions: ru ? "Вкладов за год" : "Contributions this year",
      repos: ru ? "Публичных репо" : "Public repos",
      followers: ru ? "Подписчиков" : "Followers",
      calendar: ru ? "Последние 21 день" : "Last 21 days",
      weekdays: ru ? "ВПВСЧПС" : "SMTWTFS",
      languages: ru ? "Языки в моих репозиториях" : "Languages across my repositories",
      showLanguages: true,
    },
    streak: {
      title: ru ? "Серия" : "Streak",
      current: ru ? "Текущая серия" : "Current streak",
      longest: ru ? "Рекорд за год" : "Longest this year",
      days: ru ? "дн." : "days",
    },
    socials: {
      items: [
        { icon: "brand:telegram", url: "https://t.me/" },
        { icon: "brand:discord", url: "https://discord.com/" },
        { icon: "brand:x", url: "https://x.com/" },
      ],
      variant: "chip",
      fill: "tonal",
      card: true,
    },
    buttons: {
      items: [
        { icon: "language", label: ru ? "Мой сайт" : "My website", url: "https://example.com", style: "filled" },
        { icon: "book_2", label: ru ? "Все репозитории" : "All repositories", url: "", style: "tonal" },
      ],
    },
  };
}

// Streak
export function streakOf(counts: number[], todayIncluded = true) {
  let longest = 0;
  let run = 0;
  for (const c of counts) {
    run = c > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let i = counts.length - 1;
  if (todayIncluded && i >= 0 && counts[i] === 0) i--;
  for (; i >= 0 && counts[i] > 0; i--) current++;
  return { current, longest };
}

// Files
export function slug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "x";
}

export function buttonUrl(c: Config, url: string) {
  return url || `https://github.com/${c.login}?tab=repositories`;
}

export function usedIcons(c: Config, d: Data) {
  const names = new Set<string>(["favorite", "code", "monitoring", "star", "commit", "book_2", "group", "arrow_outward", "person", ...AUTO_ICONS]);
  for (const x of c.hero.chips) names.add(x.icon);
  for (const x of c.about.items) names.add(x.icon);
  for (const x of c.now.items) names.add(x.icon);
  for (const x of c.levels.items) names.add(x.icon);
  for (const g of c.stack.groups) for (const x of g.items) names.add(x.icon);
  for (const x of c.buttons.items) names.add(x.icon);
  for (const x of c.socials.items) names.add(x.icon);
  names.add("local_fire_department");
  names.add("trophy");
  names.add("bolt");
  names.add("trending_up");
  names.add("history");
  names.add("article");
  for (const o of Object.values(c.projects.overrides)) if (o.icon) names.add(o.icon);
  projectList(c, d).forEach((r, n) => names.add(projectView(c, r, n).icon));
  return [...names].filter(Boolean);
}

export function pickIcons(all: Icons, names: string[]): Icons {
  const out: Icons = { symbol: {}, brand: {} };
  for (const n of names) {
    if (n.startsWith("brand:")) {
      const b = all.brand[n.slice(6)];
      if (b) out.brand[n.slice(6)] = { t: b.t, d: b.d, c: b.c };
    } else {
      if (all.symbol[n]) out.symbol[n] = all.symbol[n];
      if (all.symbol[n + "#fill"]) out.symbol[n + "#fill"] = all.symbol[n + "#fill"];
    }
  }
  return out;
}

const filled = new WeakMap<Icons, Icons>();

export function withFill(icons: Icons): Icons {
  let hit = filled.get(icons);
  if (hit && Object.keys(hit.symbol).length === Object.keys(icons.symbol).length) return hit;
  const symbol = { ...icons.symbol };
  for (const [k, v] of Object.entries(icons.symbol)) if (k.endsWith("#fill")) symbol[k.slice(0, -5)] = v;
  hit = { brand: icons.brand, symbol };
  filled.set(icons, hit);
  return hit;
}

export function render(c: Config, d: Data, all: Icons, avatar: string | null, themes: ("light" | "dark")[] = ["light", "dark"]) {
  const icons = c.iconFill === false ? all : withFill(all);
  const files: Record<string, string> = {};
  const repos = projectList(c, d);
  const th = getTheme(c.theme);
  for (const theme of themes) {
    const dark = theme === "dark";
    const p = th.palette(c.seed, c.scheme, dark);
    const ctx = { c, d, p, i: icons, th, dark };
    const put = (name: string, svg: string) => (files[`assets/${name}-${theme}.svg`] = svg);
    put("hero", hero(ctx, avatar));
    put("about", about(ctx));
    put("now", now(ctx));
    put("stack", stack(ctx));
    put("levels", levels(ctx));
    put("timeline", timeline(ctx));
    put("quote", quote(ctx));
    put("stats", stats(ctx));
    put("wave", wave(ctx));
    put("streak", streak(ctx));
    for (const [name, svg] of Object.entries(links(ctx))) put(name, svg);
    for (const [name, svg] of Object.entries(socials(ctx))) put(name, svg);
    for (const [name, svg] of Object.entries(buttons(ctx))) put(name, svg);
    put("credit", credit(ctx));
    repos.forEach((r, n) => put(`project-${slug(r.name)}`, card(ctx, r, n)));
  }
  return files;
}

// Readme
function linkRow(files: Record<string, string>, prefix: string, links: { url: string; alt: string }[], loose: string, sep: string) {
  const width = (name: string) => Number(/width="([\d.]+)"/.exec(files[`assets/${name}-light.svg`] ?? "")?.[1] ?? 0);
  if (files[`assets/${prefix}-l-light.svg`]) {
    const pct = (name: string) => `${(Math.floor((width(name) / 840) * 100000) / 1000).toFixed(3)}%`;
    return (
      pic(`${prefix}-l`, "", pct(`${prefix}-l`)) +
      links.map((l, n) => `<a href="${esc(l.url)}">${pic(`${prefix}-${n + 1}`, l.alt, pct(`${prefix}-${n + 1}`))}</a>`).join("") +
      pic(`${prefix}-r`, "", pct(`${prefix}-r`))
    );
  }
  return links.map((l, n) => `<a href="${esc(l.url)}">${pic(`${prefix}-${n + 1}`, l.alt, loose)}</a>`).join(sep);
}

function pic(name: string, alt: string, width = "100%") {
  return (
    `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/${name}-dark.svg">` +
    `<img src="assets/${name}-light.svg" width="${width}" alt="${esc(alt)}"></picture>`
  );
}

export function readme(c: Config, d: Data, files: Record<string, string>) {
  const repos = projectList(c, d);
  const parts: string[] = [];
  for (const id of c.order) {
    if (c.hidden.includes(id)) continue;
    if (id === "hero") parts.push(pic("hero", `${c.hero.greeting} ${c.hero.name || c.login}`));
    if (id === "about") parts.push(pic("about", c.about.title));
    if (id === "now") parts.push(pic("now", c.now.title));
    if (id === "stack") parts.push(pic("stack", c.stack.title));
    if (id === "levels") parts.push(pic("levels", c.levels.title));
    if (id === "timeline") parts.push(pic("timeline", c.timeline.title));
    if (id === "quote") parts.push(pic("quote", c.quote.text));
    if (id === "stats") parts.push(pic("stats", c.stats.title));
    if (id === "wave") parts.push(pic("wave", ""));
    if (id === "streak") parts.push(pic("streak", c.streak.title));
    if (id === "links" && c.links.items.length) {
      // Every row is its own image, so each one can point at its own article.
      parts.push(c.links.items.map((l, n) => `<a href="${esc(l.url)}">${pic(`links-${n + 1}`, l.label, "100%")}</a>`).join("\n"));
    }
    if (id === "socials" && c.socials.items.length) {
      const links = c.socials.items.map((s) => ({ url: s.url, alt: s.icon.replace("brand:", "") }));
      parts.push(linkRow(files, "social", links, c.socials.variant === "chip" ? "auto" : "56", "&nbsp;"));
    }
    if (id === "projects") {
      const cards = repos.map((r) => `<a href="${esc(r.url)}">${pic(`project-${slug(r.name)}`, r.name, "49%")}</a>`);
      for (let n = 0; n < cards.length; n += 2) parts.push(cards.slice(n, n + 2).join("&nbsp;"));
    }
    if (id === "buttons" && c.buttons.items.length) {
      const links = c.buttons.items.map((b) => ({ url: buttonUrl(c, b.url), alt: b.label }));
      parts.push(linkRow(files, "button", links, "auto", "&nbsp;&nbsp;"));
    }
  }
  parts.push(`<a href="${SITE_URL}?from=${encodeURIComponent(c.login)}">${pic("credit", "Made with persona-gh", "auto")}</a>`);
  return '<div align="center">\n\n' + parts.join("\n\n") + "\n\n</div>\n";
}
