# 031. Adaptive images and assets

- **Area:** Principal Frontend Platform, Contracts, Design Systems & Performance
- **Number within the area:** 031
- **Level:** Principal Engineer

**TypeScript / Node.js variant:** [Open the executable guided lab](../../../typescript-nodejs/02-principal-frontend-architecture/031-adaptive-images-and-assets/README.md).

## What to do

Design a policy for formats, sizes, and priority per device as a reusable capability for at least two teams or services. Define ownership, contracts, guardrails, and a strategy for adoption and zero-downtime migration.

## Scenario and scope

A small Checkout viewport receives an oversized critical image while Billing uses the same asset policy. You will serve real SVG assets of different byte sizes, select a responsive candidate in Chromium, and record the chosen URL. A deliberately large SVG comment models wasted bytes without needing an image generator.

## Tools and prerequisites

Use **Node.js 22+**, npm, Bash, and a text editor. The Node experiments use built-in APIs. Install Node from the [official download/installation page](https://nodejs.org/en/download) for your OS; on Windows run the shell examples inside WSL2. Node 22 is the minimum lab version, not a recommendation to ignore current security updates.

The browser path additionally uses **Playwright 1.65.2 and Chromium**, installed locally under `lab/` below. The tests create an HTTP server bound to 127.0.0.1 on an available port and shut it down afterward. No framework, external site, or design service is needed. See [Playwright browser installation](https://playwright.dev/docs/browsers).

Run `bash` first if your terminal uses another shell. Start at the repository root for step 1. Every later command uses the same exercise directory; do not `cd lab`, because evidence paths and persistent data are relative to the exercise.

## Guided lab

### 1. Create an isolated workspace

These commands create the files you will use; no lab implementation is assumed to exist already. For a fresh rerun, move old `lab/` and `evidence/` aside rather than mixing state from earlier attempts.

```bash
cd python/02-principal-frontend-architecture/031-adaptive-images-and-assets
set -euo pipefail
mkdir -p lab evidence
node --version | tee evidence/node-version.txt
npm --version | tee evidence/npm-version.txt
node -e 'if(Number(process.versions.node.split(".")[0])<22)throw Error("Node 22+ required")'
```

Expected: all prerequisite checks succeed. Fix a missing tool/runtime before continuing. `lab/` holds inputs/code; `evidence/` holds the outputs you actually observe.

### 2. Create the exact inputs and program files

Copy each complete block into the terminal, including the `cat` line and final `LABFILE` marker. The single-quoted heredoc keeps JavaScript/Python/JSON literal. Alternatively create the named file in your editor and paste only the content between those lines. All paths below are relative to this exercise directory.

**`lab/index.html`**

```bash
mkdir -p lab
cat > lab/index.html <<'LABFILE'
<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<body><h1>Checkout / Billing hero</h1><img id="hero" width="320" height="180" alt="Product overview">
<script>
const failure=new URLSearchParams(location.search).get('mode')==='failure';const img=document.querySelector('#hero');
if(failure)img.src='/large.svg';else{img.sizes='320px';img.srcset='/small.svg 320w, /large.svg 1280w';img.src='/small.svg';}
</script></body>

</html>
LABFILE
```

**`lab/make-assets.mjs`**

```bash
mkdir -p lab
cat > lab/make-assets.mjs <<'LABFILE'
import {writeFileSync} from 'node:fs';
for(const [name,width,padding] of [['small',320,0],['large',1280,20000]]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="180"><rect width="100%" height="100%" fill="navy"/><!--${'x'.repeat(padding)}--></svg>`;
 writeFileSync(new URL(name+'.svg',import.meta.url),svg);
}
LABFILE
```

**`lab/package.json`**

```bash
mkdir -p lab
cat > lab/package.json <<'LABFILE'
{
  "private": true,
  "type": "module",
  "dependencies": {
    "playwright": "1.65.2"
  }
}
LABFILE
```

**`lab/headers.json`**

```bash
mkdir -p lab
cat > lab/headers.json <<'LABFILE'
{}
LABFILE
```

**`lab/server.mjs`**

```bash
mkdir -p lab
cat > lab/server.mjs <<'LABFILE'
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,sep,extname} from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const headers=JSON.parse(await readFile(new URL('headers.json',import.meta.url),'utf8'));
export async function startServer(){
 const server=http.createServer(async(req,res)=>{
  try{
   const path=new URL(req.url,'http://127.0.0.1').pathname;
   const file=resolve(root,'.'+decodeURIComponent(path==='/'?'/index.html':path));
   if(!file.startsWith(root.endsWith(sep)?root:root+sep)){res.writeHead(403);res.end();return;}
   const bytes=await readFile(file);
   const type={'.html':'text/html','.mjs':'text/javascript','.svg':'image/svg+xml','.json':'application/json'}[extname(file)]??'text/plain';
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store',...headers});res.end(bytes);
  }catch{res.writeHead(404);res.end('Fixture not found');}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 return {server,origin:'http://127.0.0.1:'+server.address().port};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const {origin}=await startServer();console.log(origin+'/?mode=baseline');
}
LABFILE
```

**`lab/verify.mjs`**

```bash
mkdir -p lab
cat > lab/verify.mjs <<'LABFILE'
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {startServer} from './server.mjs';
const mode=process.argv[2]??'baseline';
assert.ok(['baseline','failure','recovery'].includes(mode));
const {server,origin}=await startServer();let browser;
try{
 browser=await chromium.launch({headless:true});const page=await browser.newPage();
 await page.setViewportSize({width:400,height:800});
 await page.goto(origin+'/?mode='+mode);
 let observed={};
 await page.locator('#hero').evaluate(img=>img.decode());
const selected=await page.locator('#hero').evaluate(img=>img.currentSrc);
assert.equal(selected.endsWith(mode==='failure'?'/large.svg':'/small.svg'),true);
const name=mode==='failure'?'large.svg':'small.svg';
const bytes=(await readFile(new URL(name,import.meta.url))).byteLength;
observed={selected:new URL(selected).pathname,bytes};
assert.equal(bytes>10000,mode==='failure');
 await page.screenshot({path:'evidence/'+mode+'.png',fullPage:true});
 console.log(JSON.stringify({mode,observed,fixture_matched:true},null,2));
}finally{
 if(browser)await browser.close();
 await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
}
LABFILE
```

Install the pinned browser dependency **after** creating package.json:

```bash
npm install --prefix lab
npm exec --prefix lab -- playwright install chromium
cp lab/package-lock.json evidence/package-lock.json
```

On Linux, if Chromium reports missing shared libraries, run `npm exec --prefix lab -- playwright install --with-deps chromium` and retry. This optional OS-dependency installation may use sudo.

Prepare the generated local assets:

```bash
node lab/make-assets.mjs
```

A successful **failure** run means the documented failure/rejection was reproduced and matched its assertion. It does not approve a vulnerable behavior for deployment. Unexpected outcomes exit nonzero and, with `pipefail`, stop the walkthrough.

### 3. Run the baseline case

Open a fresh Chromium page for the baseline interactions.

```bash
node lab/verify.mjs baseline | tee evidence/baseline.json
```

**Expected result:** The browser selects small.svg and its fixture is below 10,000 bytes. A screenshot is saved to `evidence/baseline.png`.

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 4. Run the failure case

Open the controlled failure URL and execute the same boundary checks.

```bash
node lab/verify.mjs failure | tee evidence/failure.json
```

**Expected result:** The oversized large.svg is selected and exceeds 10,000 bytes. A screenshot is saved to `evidence/failure.png`.

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 5. Run the recovery case

Open the recovery path and rerun the user interactions.

```bash
node lab/verify.mjs recovery | tee evidence/recovery.json
```

**Expected result:** Responsive selection returns to small.svg. A screenshot is saved to `evidence/recovery.png`.

If the result differs, inspect the named input, implementation, and captured evidence before continuing. Preserve baseline/failure output so you can explain exactly what the recovery changed.

### 6. Review scope, trade-offs, and additional checks

Compare responsive selection with a single high-resolution asset. Record encoded bytes, decode behavior, and real rendering under a throttled connection before asserting LCP improvement. SVG support does not demonstrate AVIF/WebP fallback; test your real raster formats on supported browsers.

To inspect the page manually, run `node lab/server.mjs` in another terminal from this exercise directory. Open the printed loopback URL; change `mode=baseline` to `mode=failure` or `mode=recovery`. Stop that manual server with Ctrl+C. Automated checks prove only the interactions asserted above; record any required keyboard, screen-reader, browser-matrix, or visual review separately.

### 7. Record evidence and finish the exercise criteria

Create a review file with this exact structure, then replace each `not measured` entry with observations from your run:

```bash
cat > lab/acceptance.md <<'LABFILE'
# Acceptance review

| Criterion | Implementation/input path | Command or manual procedure | Threshold | Observed result | Evidence path | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline for both consumers | lab/ | Step 3 | Match the documented baseline | not measured | evidence/baseline.json | open |
| Primary failure and containment | lab/ | Step 4 | Match the documented failure boundary | not measured | evidence/failure.json | open |
| Recovery / compatible rollback | lab/ | Step 5 | Match the documented recovery | not measured | evidence/recovery.json | open |
| Remaining SPEC criteria | SPEC.md section 4 | Add exact procedure before running | Set numeric values and windows | not measured | Add actual evidence path | open |
LABFILE
```

Read **[SPEC.md](SPEC.md) section 4** and add a separate row for each remaining criterion. Name owners and versioned contracts, accept/reject fixtures, numeric quality/availability/latency/cost budgets and observation windows, drift detection, an approved exception with expiry, coexistence, and rollback. Mark synthetic scores, model time, token units, and cost assumptions explicitly. A local fixture run does not automatically satisfy all SPEC criteria.

Complete **SPEC section 5 (ADR)** with tool versions, exact commands, observed results, two design alternatives, the chosen trade-off, limitations, and follow-up owners. Keep sensitive real inputs out of evidence. Update this exercise’s row in [TRACKER.csv](../../TRACKER.csv) to `in_progress` while working and `done` only when every required criterion has verifiable passing evidence.

## Troubleshooting and reruns

- **Missing file:** run `pwd`; it must be this exercise directory. Create every named file in step 2 before running the program.
- **Unexpected assertion:** inspect `evidence/` and the matching fixture. A mismatch is evidence of a bug or changed assumption; do not replace assertions with unconditional success.
- **State-dependent rerun:** archive old `lab/` and `evidence/` directories, recreate files, and run baseline → failure → recovery in order. Checkpoint examples intentionally retain state across those commands.
- **Browser or package missing:** repeat the local npm/browser installation in step 2. Confirm the Node process resolves Playwright from `lab/node_modules`; the browser executable and npm package are separate installations.

## Verification

In a reproducible environment, simulate a situation in which a critical image is delivered at an excessive size over a slow network; measure bytes and rendering and verify fallbacks in supported browsers. Compare the results against the agreed SLIs/SLOs and latency, error, and cost budgets, and demonstrate the contingency plan or rollback.

See [SPEC.md](SPEC.md) for scope, criteria, and the execution and decision log.
