import { PROJECTS, SCHOOL_PROTOS, FLYERS, categoryOf } from "../data/data.js";
import { SHAPES } from "../data/shapes.js";

const key = (item) => item.thumb.replace(/\.\w+$/, "").replaceAll("/", "-");
export const thumb = (item) => `thumbs/${key(item)}.webp`;
export const sizeOf = (item) => SHAPES[key(item)]; // [width, height] of the file in thumbs/
export const shapeOf = (item) => sizeOf(item)[0] / sizeOf(item)[1];
export const ALL_WORK = [...PROJECTS, ...SCHOOL_PROTOS, ...FLYERS].map((it) => ({ ...it, cat: categoryOf(it) }));

const TONES = [["#D8B4FE", "#21143A"], ["#F8F7FF", "#21143A"], ["#7C4DF0", "#fff"], ["#B794FC", "#21143A"], ["#4b2a9c", "#fff"], ["#E9D5FF", "#21143A"]];
/** Card colour, text colour and order number for the CSS. */
export const tone = (i) => ({ "--c": TONES[i % 6][0], "--t": TONES[i % 6][1], "--i": i });
