// Render the HTML source to a 1200 x 630 Open Graph PNG with system Chrome.
// Output is replaced only after a successful render and PNG dimension validation.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const candidates = [process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const chrome = candidates.find(path => path && existsSync(path));
if (!chrome) throw new Error('Chrome not found. Set CHROME_BIN to your Chrome/Chromium executable.');
const work = mkdtempSync(join(tmpdir(), 'resume-og-'));
try {
  const output = join(work, 'OG.png');
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    `--user-data-dir=${join(work, 'profile')}`,
    '--window-size=1200,630', '--force-device-scale-factor=1',
    '--virtual-time-budget=1000', `--screenshot=${output}`,
    pathToFileURL(join(root, 'other/og/og.html')).href,
  ], { stdio: 'pipe', timeout: 30000 });
  const png = readFileSync(output);
  if (png.length < 24 || png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
      || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) {
    throw new Error('Expected a 1200 x 630 PNG; existing OG.png was not replaced.');
  }
  copyFileSync(output, join(root, 'public/OG.png'));
  console.log('Generated public/OG.png (1200 x 630).');
} catch (error) {
  console.error(`OG generation failed (${error.signal || error.message}). Existing OG.png was not replaced.`);
  if (error.stderr?.length) console.error(error.stderr.toString().slice(-3000));
  process.exitCode = 1;
} finally {
  rmSync(work, { recursive: true, force: true });
}
