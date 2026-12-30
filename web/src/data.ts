import courseJson from "@shared/course_data.json";
import type { CourseData, BiText, Lang } from "./types";

export const courseData = courseJson as unknown as CourseData;

export function t(bi: BiText, lang: Lang): string {
  return lang === "ar" ? bi.ar : bi.en;
}
