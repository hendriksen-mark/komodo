// Run with: `npm test` (in `ui/`).

import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDiskSize, usagePercent } from "./stats.ts";

test("usage of an unknown or zero total is unknown, not NaN or 0", () => {
  assert.equal(usagePercent(undefined, undefined), undefined);
  assert.equal(usagePercent(0, 0), undefined);
  assert.equal(usagePercent(5, 0), undefined);
  assert.equal(usagePercent(undefined, 10), 0);
  assert.equal(usagePercent(2.5, 10), 25);
});

test("disk sizes use the largest applicable binary unit", () => {
  assert.equal(formatDiskSize(0), "0 B");
  assert.equal(formatDiskSize(1023 / 1024 ** 3), "1023 B");
  assert.equal(formatDiskSize(1 / 1024 ** 2), "1.00 KB");
  assert.equal(formatDiskSize(1 / 1024), "1.00 MB");
  assert.equal(formatDiskSize(1), "1.00 GB");
  assert.equal(formatDiskSize(1023), "1023.00 GB");
  assert.equal(formatDiskSize(1024), "1.00 TB");
  assert.equal(formatDiskSize(4690.13), "4.58 TB");
  assert.equal(formatDiskSize(1024 ** 2), "1024.00 TB");
});
