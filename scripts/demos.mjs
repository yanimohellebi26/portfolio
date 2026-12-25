// Opens every live demo linked from the project cards, and fails if one of them is down.
// Usage: node scripts/demos.mjs
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/data/projects.js', import.meta.url), 'utf8');
const demos = [...new Set(source.match(/https:\/\/[a-z0-9.-]+\.(?:vercel\.app|streamlit\.app)[^"'`\s)<]*/g))];
if (demos.length < 20) throw new Error(`Only ${demos.length} demo links found: has projects.js changed shape?`);

/* Follows redirects as a browser does, cookies kept: a Streamlit app sends its visitors through a sign-in page that loops without them. */
async function visit(url) {
    const jars = {}; // one per host: the sign-in page and the application give the same name to different cookies
    for (let step = 0; step < 10; step++) {
        const cookies = (jars[new URL(url).host] ||= new Map());
        const cookie = [...cookies].map((pair) => pair.join('=')).join('; ');
        const answer = await fetch(url, { redirect: 'manual', headers: cookie ? { cookie } : {}, signal: AbortSignal.timeout(30000) });
        const next = answer.status >= 300 && answer.status < 400 && answer.headers.get('location');
        if (!next) return answer;
        for (const line of answer.headers.getSetCookie()) {
            const [name, ...value] = line.split(';')[0].split('=');
            cookies.set(name, value.join('='));
        }
        url = new URL(next, url).href;
    }
    throw Object.assign(new Error('Too many redirects'), { name: 'redirects without end' });
}

async function open(url) {
    try {
        const answer = await visit(url);
        const page = await answer.text();
        if (!answer.ok) return `answers ${answer.status}`;
        return page.includes('<') ? null : 'answers an empty page';
    } catch (error) {
        return error.cause?.code || error.name;
    }
}

const down = (
    await Promise.all(
        demos.map(async (url) => {
            // A server that is starting up gets a second chance.
            const problem = (await open(url)) && (await new Promise((r) => setTimeout(r, 20000)), await open(url));
            return problem && `${url} ${problem}`;
        })
    )
).filter(Boolean);

console.log(`${demos.length - down.length} of ${demos.length} demos answer.`);
if (down.length) {
    console.error(down.join('\n'));
    process.exitCode = 1;
}
