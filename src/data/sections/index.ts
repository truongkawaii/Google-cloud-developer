import type { Section } from "../../types";
import { s01 } from "./s01";
import { s02 } from "./s02";
import { s03 } from "./s03";
import { s05 } from "./s05";
import { s06 } from "./s06";
import { s07 } from "./s07";
import { s08 } from "./s08";
import { s09 } from "./s09";
import { s10 } from "./s10";
import { s11 } from "./s11";
import { s12 } from "./s12";
import { s13 } from "./s13";
import { s14 } from "./s14";
import { s15 } from "./s15";
import { s16 } from "./s16";
import { s17 } from "./s17";
import { s18 } from "./s18";
import { s19 } from "./s19";
import { s20 } from "./s20";
import { s21 } from "./s21";
import { s22 } from "./s22";
import { s23 } from "./s23";
import { s24 } from "./s24";
import { s25 } from "./s25";
import { s26 } from "./s26";
import { s27 } from "./s27";
import { s28 } from "./s28";
import { s29 } from "./s29";
import { s30 } from "./s30";
import { s31 } from "./s31";
import { s32 } from "./s32";
import { s33 } from "./s33";
import { s34 } from "./s34";
import { s35 } from "./s35";
import { s36 } from "./s36";
import { s37 } from "./s37";
import { s38 } from "./s38";
import { s39 } from "./s39";
import { s40 } from "./s40";
import { s41 } from "./s41";
import { s42 } from "./s42";
import { s43 } from "./s43";
import { s44 } from "./s44";
import { s45 } from "./s45";
import { s46 } from "./s46";
import { s47 } from "./s47";
import { s48 } from "./s48";
import { s49 } from "./s49";
import { s51 } from "./s51";
import { s52 } from "./s52";
import { s53 } from "./s53";

const ALL: Section[] = [
  s01, s02, s03, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17,
  s18, s19, s20, s21, s22, s23, s24, s25, s26, s27, s28, s29, s30, s31, s32, s33,
  s34, s35, s36, s37, s38, s39, s40, s41, s42, s43, s44, s45, s46, s47, s48, s49,
  s51, s52, s53,
];

// Map id -> Section (tất cả section đã có nội dung chi tiết song ngữ).
export const SECTIONS: Record<string, Section> = Object.fromEntries(ALL.map((s) => [s.id, s]));

export const getSection = (id: string): Section | undefined => SECTIONS[id];
export const hasContent = (id: string): boolean => id in SECTIONS;
export const allSections = (): Section[] => ALL;
