import { readdirSync } from "node:fs";
import path from "node:path";

const directory = path.join(process.cwd(), "public/images/performance");

export const notices = readdirSync(directory)
  .filter((file) => /^\d{4}년_공사실적\.png$/.test(file))
  .sort()
  .reverse()
  .map((file) => ({
    id: file.slice(0, 4),
    title: file.slice(0, -4).replace("_", " "),
    image: `/images/performance/${encodeURIComponent(file)}`,
  }));
