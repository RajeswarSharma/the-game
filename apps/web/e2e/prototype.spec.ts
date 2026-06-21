import { inflateSync } from "node:zlib";

import { expect, test } from "@playwright/test";

function paethPredictor(left: number, above: number, upperLeft: number) {
  const estimate = left + above - upperLeft;
  const leftDistance = Math.abs(estimate - left);
  const aboveDistance = Math.abs(estimate - above);
  const upperLeftDistance = Math.abs(estimate - upperLeft);

  if (leftDistance <= aboveDistance && leftDistance <= upperLeftDistance) {
    return left;
  }

  return aboveDistance <= upperLeftDistance ? above : upperLeft;
}

function isNonblankPng(buffer: Buffer) {
  const pngSignature = "89504e470d0a1a0a";
  if (buffer.subarray(0, 8).toString("hex") !== pngSignature) {
    return false;
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks: Buffer[] = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.subarray(offset + 4, offset + 8).toString("ascii");
    const data = buffer.subarray(offset + 8, offset + 8 + length);

    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }

    offset += length + 12;
  }

  const channelsByColorType: Record<number, number> = {
    0: 1,
    2: 3,
    4: 2,
    6: 4
  };
  const channels = channelsByColorType[colorType];
  if (!width || !height || bitDepth !== 8 || !channels || idatChunks.length === 0) {
    return false;
  }

  const inflated = inflateSync(Buffer.concat(idatChunks));
  const stride = width * channels;
  const rows = Array.from({ length: height }, () => Buffer.alloc(stride));
  let sourceOffset = 0;

  for (let y = 0; y < height; y += 1) {
    const filter = inflated[sourceOffset];
    sourceOffset += 1;
    const source = inflated.subarray(sourceOffset, sourceOffset + stride);
    sourceOffset += stride;
    const row = rows[y];
    const previous = y > 0 ? rows[y - 1] : undefined;

    for (let index = 0; index < stride; index += 1) {
      const left = index >= channels ? row[index - channels] : 0;
      const above = previous ? previous[index] : 0;
      const upperLeft = previous && index >= channels ? previous[index - channels] : 0;
      let value = source[index];

      if (filter === 1) {
        value += left;
      } else if (filter === 2) {
        value += above;
      } else if (filter === 3) {
        value += Math.floor((left + above) / 2);
      } else if (filter === 4) {
        value += paethPredictor(left, above, upperLeft);
      } else if (filter !== 0) {
        return false;
      }

      row[index] = value & 255;
    }
  }

  let visibleSamples = 0;
  const xStep = Math.max(1, Math.floor(width / 16));
  const yStep = Math.max(1, Math.floor(height / 12));

  for (let y = 0; y < height; y += yStep) {
    const row = rows[y];
    for (let x = 0; x < width; x += xStep) {
      const index = x * channels;
      const red = row[index];
      const green = channels === 1 ? red : row[index + 1];
      const blue = channels === 1 ? red : row[index + 2];
      const alpha = channels === 4 ? row[index + 3] : 255;

      if (alpha > 0 && red + green + blue > 35) {
        visibleSamples += 1;
      }
    }
  }

  return visibleSamples > 8;
}

test("prototype scene shows metrics overlay and a nonblank canvas", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("debug-overlay")).toBeVisible();
  await expect(page.getByText("FPS")).toBeVisible();
  await expect(page.getByText("Entities")).toBeVisible();
  await expect(page.getByText("Chunks")).toBeVisible();
  await expect(page.getByText("Network")).toBeVisible();

  const canvasHost = page.getByTestId("prototype-canvas");
  await expect(canvasHost).toBeVisible();

  const canvas = page.locator('canvas[data-testid="prototype-canvas"], [data-testid="prototype-canvas"] canvas, canvas').first();
  await expect(canvas).toBeVisible();
  await page.waitForTimeout(500);

  const nonblank = isNonblankPng(await canvas.screenshot());

  expect(nonblank).toBe(true);
});
