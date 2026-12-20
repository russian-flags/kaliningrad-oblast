import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "bagrationovsk",
    "code": "BAGRATIONOVSK",
    "nameRu": "Багратионовск",
    "nameEn": "Bagrationovsk",
    "aliases": []
  },
  {
    "slug": "baltiysk",
    "code": "BALTIYSK",
    "nameRu": "Балтийск",
    "nameEn": "Baltiysk",
    "aliases": []
  },
  {
    "slug": "gvardeysk",
    "code": "GVARDEYSK",
    "nameRu": "Гвардейск",
    "nameEn": "Gvardeysk",
    "aliases": []
  },
  {
    "slug": "gurevsk",
    "code": "GUREVSK",
    "nameRu": "Гурьевск",
    "nameEn": "Gurevsk",
    "aliases": []
  },
  {
    "slug": "gusev",
    "code": "GUSEV",
    "nameRu": "Гусев",
    "nameEn": "Gusev",
    "aliases": []
  },
  {
    "slug": "zelenogradsk",
    "code": "ZELENOGRADSK",
    "nameRu": "Зеленоградск",
    "nameEn": "Zelenogradsk",
    "aliases": []
  },
  {
    "slug": "kaliningrad",
    "code": "KALININGRAD",
    "nameRu": "Калининград",
    "nameEn": "Kaliningrad",
    "aliases": []
  },
  {
    "slug": "krasnoznamensk",
    "code": "KRASNOZNAMENSK",
    "nameRu": "Краснознаменск",
    "nameEn": "Krasnoznamensk",
    "aliases": []
  },
  {
    "slug": "ladushkin",
    "code": "LADUSHKIN",
    "nameRu": "Ладушкин",
    "nameEn": "Ladushkin",
    "aliases": []
  },
  {
    "slug": "neman",
    "code": "NEMAN",
    "nameRu": "Неман",
    "nameEn": "Neman",
    "aliases": []
  },
  {
    "slug": "nesterov",
    "code": "NESTEROV",
    "nameRu": "Нестеров",
    "nameEn": "Nesterov",
    "aliases": []
  },
  {
    "slug": "ozyorsk",
    "code": "OZYORSK",
    "nameRu": "Озёрск",
    "nameEn": "Ozyorsk",
    "aliases": [
      "Ozersk",
      "Озерск"
    ]
  },
  {
    "slug": "pionersky",
    "code": "PIONERSKY",
    "nameRu": "Пионерский",
    "nameEn": "Pionersky",
    "aliases": []
  },
  {
    "slug": "pravdinsk",
    "code": "PRAVDINSK",
    "nameRu": "Правдинск",
    "nameEn": "Pravdinsk",
    "aliases": []
  },
  {
    "slug": "svetlogorsk",
    "code": "SVETLOGORSK",
    "nameRu": "Светлогорск",
    "nameEn": "Svetlogorsk",
    "aliases": []
  },
  {
    "slug": "slavsk",
    "code": "SLAVSK",
    "nameRu": "Славск",
    "nameEn": "Slavsk",
    "aliases": []
  },
  {
    "slug": "sovetsk",
    "code": "SOVETSK",
    "nameRu": "Советск",
    "nameEn": "Sovetsk",
    "aliases": []
  },
  {
    "slug": "chernyakhovsk",
    "code": "CHERNYAKHOVSK",
    "nameRu": "Черняховск",
    "nameEn": "Chernyakhovsk",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
