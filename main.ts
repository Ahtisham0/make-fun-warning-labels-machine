// Machine-Written Warning Labels, One Line Each.
// One brutally funny sentence of product warning-label copy for humans,
// in the voice of an AI that has been watching us.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: The human operating this product has never once read a warning label, which is why this one is addressed to the repair technician.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
if (LABEL.length < 1 || LABEL.length > 200 || LABEL.trim().length === 0) {
  throw new Error(`entry length ${LABEL.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
