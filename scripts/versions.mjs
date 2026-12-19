// Local-only version comparer. Never deployed: it lives outside src/ and is not part of the site build.
//
//   npm run versions            build any missing versions, then open the switcher
//   npm run versions -- --rebuild   rebuild every version from scratch
//
// Each git tag named v1, v2, v3 ... is one saved version of the site. The script exports
// each tag into .versions/src/<tag>, builds it into .versions/site/<tag>, then serves:
//   http://127.0.0.1:5100        switcher with V1 / V2 / ... buttons (keys 1-9 work too)
//   http://127.0.0.1:5101 ...    each version on its own port, full screen
// To save a new version: commit, then `git tag v5` (next number).

import { execSync } from 'node:child_process'
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, symlinkSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const work = path.join(root, '.versions')
const rebuild = process.argv.includes('--rebuild')
const sh = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim()

const tags = sh('git tag --list "v*"')
  .split(/\r?\n/)
  .filter((t) => /^v\d+$/.test(t))
  .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
if (!tags.length) throw new Error('No version tags found. Create one with: git tag v1 <commit>')

for (const tag of tags) {
  const src = path.join(work, 'src', tag)
  const out = path.join(work, 'site', tag)
  if (!rebuild && existsSync(path.join(out, 'index.html'))) continue
  console.log(`Building ${tag} ...`)
  rmSync(src, { recursive: true, force: true })
  rmSync(out, { recursive: true, force: true })
  mkdirSync(src, { recursive: true })
  // Export the tag's files with a throwaway index, so the real checkout and staging area are untouched.
  const env = { ...process.env, GIT_INDEX_FILE: path.join(work, `index-${tag}`) }
  execSync(`git read-tree ${tag}`, { cwd: root, env })
  execSync(`git checkout-index -a -f --prefix="${src.replaceAll('\\', '/')}/"`, { cwd: root, env })
  rmSync(env.GIT_INDEX_FILE, { force: true })
  symlinkSync(path.join(root, 'node_modules'), path.join(src, 'node_modules'), 'junction')
  sh(`node "${path.join(root, 'node_modules', 'vite', 'bin', 'vite.js')}" build --logLevel error --outDir "${out}" --emptyOutDir`, src)
}

const subjects = Object.fromEntries(tags.map((t) => [t, sh(`git log -1 --format=%s ${t}`)]))

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
  '.json': 'application/json', '.txt': 'text/plain',
}

function serveFolder(dir) {
  return (req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = path.join(dir, path.normalize(urlPath))
    if (!file.startsWith(dir)) return res.writeHead(403).end()
    if (!existsSync(file) || statSync(file).isDirectory()) file = path.join(dir, 'index.html')
    const body = readFileSync(file)
    const type = MIME[path.extname(file)] ?? 'application/octet-stream'
    // Video seeking needs range support.
    const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/)
    if (range && type === 'video/mp4') {
      const start = Number(range[1] || 0)
      const end = range[2] ? Number(range[2]) : body.length - 1
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 })
      return res.end(body.subarray(start, end + 1))
    }
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body)
  }
}

const BASE = 5100
tags.forEach((tag, i) => createServer(serveFolder(path.join(work, 'site', tag))).listen(BASE + 1 + i, '127.0.0.1'))

const switcher = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Portfolio versions</title>
<style>
  body{margin:0;font:15px system-ui,sans-serif;display:flex;flex-direction:column;height:100vh;background:#1c1917;color:#f6f4f1}
  nav{display:flex;gap:6px;align-items:center;padding:8px 12px;flex-wrap:wrap}
  button{font:inherit;padding:6px 14px;border-radius:6px;border:1px solid #57534e;background:transparent;color:inherit;cursor:pointer}
  button[aria-pressed=true]{background:#f6f4f1;color:#1c1917}
  #note{opacity:.75;margin-left:8px;flex:1;min-width:12rem} a{color:#e7c9a9}
  label{opacity:.85} iframe{flex:1;border:0;background:#fff;align-self:center;width:100%}
</style></head><body>
<nav>
  ${tags.map((t, i) => `<button data-i="${i}">${t.toUpperCase()}</button>`).join('')}
  <span id="note"></span>
  <label>Width <select id="w"><option value="100%">Full</option><option value="1024px">Laptop 1024</option><option value="768px">Tablet 768</option><option value="390px">Phone 390</option></select></label>
  <a id="open" target="_blank">Open alone</a>
</nav>
<iframe id="f" title="Selected version"></iframe>
<script>
  const tags=${JSON.stringify(tags)}, notes=${JSON.stringify(subjects)}, base=${BASE};
  const f=document.getElementById('f'), btns=[...document.querySelectorAll('button')];
  function show(i){ if(!tags[i])return; const url='http://127.0.0.1:'+(base+1+i)+'/';
    f.src=url; document.getElementById('open').href=url; document.getElementById('note').textContent=notes[tags[i]];
    btns.forEach((b,j)=>b.setAttribute('aria-pressed', String(i===j))); history.replaceState(null,'','#'+tags[i]); }
  btns.forEach(b=>b.onclick=()=>show(+b.dataset.i));
  document.getElementById('w').onchange=e=>f.style.width=e.target.value;
  addEventListener('keydown',e=>{ if(/^[1-9]$/.test(e.key)) show(+e.key-1); });
  const h=tags.indexOf(location.hash.slice(1)); show(h>=0?h:tags.length-1);
</script></body></html>`

createServer((req, res) => res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(switcher)).listen(BASE, '127.0.0.1', () => {
  console.log(`\nVersions: ${tags.join(', ')}`)
  console.log(`Switcher: http://127.0.0.1:${BASE}  (press Ctrl+C to stop)`)
  tags.forEach((t, i) => console.log(`  ${t}: http://127.0.0.1:${BASE + 1 + i}`))
  if (process.platform === 'win32' && !process.argv.includes('--no-open')) execSync(`start "" http://127.0.0.1:${BASE}`)
})
