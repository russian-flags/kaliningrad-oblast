import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "bagrationovsk": () => import("./loaders/bagrationovsk.js") as Promise<FlagModule>,
  "baltiysk": () => import("./loaders/baltiysk.js") as Promise<FlagModule>,
  "gvardeysk": () => import("./loaders/gvardeysk.js") as Promise<FlagModule>,
  "gurevsk": () => import("./loaders/gurevsk.js") as Promise<FlagModule>,
  "gusev": () => import("./loaders/gusev.js") as Promise<FlagModule>,
  "zelenogradsk": () => import("./loaders/zelenogradsk.js") as Promise<FlagModule>,
  "kaliningrad": () => import("./loaders/kaliningrad.js") as Promise<FlagModule>,
  "krasnoznamensk": () => import("./loaders/krasnoznamensk.js") as Promise<FlagModule>,
  "ladushkin": () => import("./loaders/ladushkin.js") as Promise<FlagModule>,
  "neman": () => import("./loaders/neman.js") as Promise<FlagModule>,
  "nesterov": () => import("./loaders/nesterov.js") as Promise<FlagModule>,
  "ozyorsk": () => import("./loaders/ozyorsk.js") as Promise<FlagModule>,
  "pionersky": () => import("./loaders/pionersky.js") as Promise<FlagModule>,
  "pravdinsk": () => import("./loaders/pravdinsk.js") as Promise<FlagModule>,
  "svetlogorsk": () => import("./loaders/svetlogorsk.js") as Promise<FlagModule>,
  "slavsk": () => import("./loaders/slavsk.js") as Promise<FlagModule>,
  "sovetsk": () => import("./loaders/sovetsk.js") as Promise<FlagModule>,
  "chernyakhovsk": () => import("./loaders/chernyakhovsk.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
