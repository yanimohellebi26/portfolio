// Opens every live demo linked from the project cards, and fails if one of them is down.
// Usage: node scripts/demos.mjs
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/data/projects.js', import.meta.url), 'utf8');
const demos = [...new Set(source.match(/https:\/\/[a-z0-9.-]+\.(?:vercel\.app|streamlit\.app)[^"'`\s)<]*/g))];
if (demos.length < 20) throw new Error(`Only ${demos.length} demo links found: has projects.js changed shape?`);

async function open(url) {
    try {
        const answer = await fetch(url, { signal: AbortSignal.timeout(30000) });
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
