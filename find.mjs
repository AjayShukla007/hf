/**
 * Simple Hacktoberfest Issue Finder
 *
 * Searches GitHub for repos opted into Hacktoberfest and lists open issues
 * with labels like "good first issue" or "hacktoberfest".
 *
 * do it like this: node find.mjs --topic hacktoberfest --language typescript,javascript --labels "good first issue,hacktoberfest" --maxRepos 8 --maxIssues 5
 * set GITHUB_TOKEN to raise rate limits and avoid anonymous throttling.
 */

//supports --key=value and --key value
const argv = process.argv.slice(2)
const args = new Map()
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (!a.startsWith('--')) continue
  const raw = a.slice(2)
  if (raw.includes('=')) {
    const [k, v] = raw.split('=')
    args.set(k, v)
  } else {
    const next = argv[i + 1]
    if (next && !next.startsWith('--')) {
      args.set(raw, next)
      i++
    } else {
      args.set(raw, 'true')
    }
  }
}

const topics = (args.get('topic') || 'hacktoberfest').split(',').map((s) => s.trim()).filter(Boolean)
const languages = (args.get('language') || 'typescript,javascript').split(',').map((s) => s.trim()).filter(Boolean)
const labels = (args.get('labels') || 'good first issue,hacktoberfest').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
const maxRepos = Number(args.get('maxRepos') || 8)
const maxIssues = Number(args.get('maxIssues') || 5)
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN

const headers = {
  'Accept': 'application/vnd.github+json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function gh(url) {
  const res = await fetch(url, { headers })
  if (res.status === 403) {
    const text = await res.text()
    throw new Error(`GitHub API rate limited or forbidden. ${text}`)
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`GitHub API error ${res.status}: ${text}`)
  }
  return res.json()
}

function uniqBy(arr, keyFn) {
  const m = new Map()
  for (const item of arr) {
    const k = keyFn(item)
    if (!m.has(k)) m.set(k, item)
  }
  return [...m.values()]
}

async function searchRepos() {
  const queries = []
  for (const t of topics) {
    const langQuery = languages.map((l) => `language:${encodeURIComponent(l)}`).join('+')
    queries.push(`https://api.github.com/search/repositories?q=topic:${encodeURIComponent(t)}+${langQuery}&sort=updated&order=desc&per_page=${Math.min(30, maxRepos)}`)
  }
  const results = []
  for (const q of queries) {
    const data = await gh(q)
    results.push(...(data.items || []))
    await sleep(150)
  }
  const unique = uniqBy(results, (r) => r.full_name).slice(0, maxRepos)
  return unique
}

async function listIssues(owner, repo) {
  const url = `https://api.github.com/repos/${owner}/${repo}/issues?state=open&per_page=50`
  const data = await gh(url)
  const labelSet = new Set(labels)
  const filtered = data.filter((it) => !it.pull_request && it.labels?.some((l) => labelSet.has(String(l.name).toLowerCase())))
  return filtered.slice(0, maxIssues)
}

async function main() {
  console.log(`Searching repos with topics=[${topics.join(', ')}], languages=[${languages.join(', ')}] ...`) 
  const repos = await searchRepos()

  if (!repos.length) {
    console.log('No repositories found for given filters.')
    return
  }

  for (const r of repos) {
    console.log(`\nRepo: ${r.full_name} — ⭐ ${r.stargazers_count} — ${r.html_url}`)
    try {
      const issues = await listIssues(r.owner.login, r.name)
      if (!issues.length) {
        console.log('  No matching open issues with requested labels.')
      } else {
        for (const it of issues) {
          const labelNames = it.labels?.map((l) => l.name).join(', ') || ''
          console.log(`  • [${it.title}](${it.html_url}) — labels: ${labelNames}`)
        }
      }
      await sleep(150)
    } catch (e) {
      console.log(`  Failed to fetch issues: ${e.message}`)
    }
  }

  console.log('\nDone.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})