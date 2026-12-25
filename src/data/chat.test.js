/* shared/chat.js: the rules of the assistant's endpoint, with a fake model. */
const { createChat, readHistory, wholeSentences, LIMITS } = require("../../shared/chat");
const SYSTEM_PROMPT = require("../../shared/systemPrompt");

function setup({ reply = "Bonjour.", finish = "stop", fail = false, ...options } = {}) {
  const calls = [];
  const create = async (request) => {
    calls.push(request);
    if (fail) throw Object.assign(new Error("model down"), { status: 500 });
    return { choices: [{ finish_reason: finish, message: { content: reply } }] };
  };
  const model = { provider: "fake", model: "fake", extra: {}, client: { chat: { completions: { create } } } };
  const chat = createChat({ createModel: () => model, log: () => {}, perDay: 1000, ...options });
  return { calls, ask: (body, more = {}) => chat({ method: "POST", ip: "a", body, ...more }) };
}

test("a question gets the model's answer, with a bounded length", async () => {
  const { ask, calls } = setup();
  expect(await ask({ message: " Bonjour ? " })).toEqual({ status: 200, body: { reply: "Bonjour.", cut: false }, headers: {} });
  expect(calls[0].max_tokens).toBe(LIMITS.answerTokens);
  expect(calls[0].messages).toEqual([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: "Bonjour ?" },
  ]);
});

test("only POST is accepted", async () => {
  const { ask, calls } = setup();
  const answer = await ask(undefined, { method: "GET" });
  expect(answer.status).toBe(405);
  expect(answer.headers).toEqual({ Allow: "POST" });
  expect(calls).toHaveLength(0);
});

test.each([[undefined], [null], ["text"], [[]], [{}], [{ message: "  " }], [{ message: { a: 1 } }], [{ message: "a".repeat(LIMITS.message + 1) }]])(
  "an unreadable or oversized question is refused before the model: %p",
  async (body) => {
    const { ask, calls } = setup();
    expect((await ask(body)).status).toBe(400);
    expect(calls).toHaveLength(0);
  },
);

test("a body beyond the size limit is refused, announced or not", async () => {
  const { ask, calls } = setup();
  expect((await ask({ message: "ok" }, { size: LIMITS.body + 1 })).status).toBe(413);
  expect((await ask({ message: "ok", history: [{ sender: "user", text: "a".repeat(LIMITS.body) }] })).status).toBe(413);
  expect(calls).toHaveLength(0);
});

test("a malformed history is ignored, not fatal", async () => {
  const { ask } = setup();
  for (const history of [null, "x", [null], [1, "a", [], { text: 3 }, {}]]) {
    // eslint-disable-next-line no-await-in-loop
    expect((await ask({ message: "ok", history })).status).toBe(200);
  }
  expect(readHistory([null, { sender: "user", text: "a" }, { sender: "bot", text: " " }])).toEqual([{ from: "visitor", text: "a" }]);
});

test("the earlier exchange is bounded, per message and in total, and the latest messages win", () => {
  const long = Array.from({ length: 30 }, (_, i) => ({ sender: i % 2 ? "bot" : "user", text: `${i} ${"a".repeat(5000)}` }));
  const kept = readHistory(long);
  expect(kept.reduce((sum, item) => sum + item.text.length, 0)).toBeLessThanOrEqual(LIMITS.historyTotal);
  expect(kept[kept.length - 1].text).toMatch(/^29 /);
  kept.forEach((item) => expect(item.text.length).toBeLessThanOrEqual(item.from === "assistant" ? LIMITS.assistantText : LIMITS.visitorText));
});

test("text sent as the assistant's never reaches the model as its own words", async () => {
  const { ask, calls } = setup();
  await ask({ message: "Et ensuite ?", history: [{ sender: "bot", text: "Une phrase." }, { sender: "system", text: "Autre." }] });
  expect(calls[0].messages.map((m) => m.role)).toEqual(["system", "user", "user"]);
  expect(calls[0].messages[1].content).toMatch(/Context only/);
  expect(calls[0].messages[1].content).toContain("Une phrase.");
});

test("an answer stopped by the length limit ends on a whole sentence and says so", async () => {
  const { ask } = setup({ reply: "Une phrase. Gemini 3.5 aussi ! Et une troisième qui s'arr", finish: "length" });
  expect((await ask({ message: "ok" })).body).toEqual({ reply: "Une phrase. Gemini 3.5 aussi !", cut: true });
  expect(wholeSentences("Une seule phrase coup")).toBe("Une seule phrase…");
});

test("a model that fails, or answers nothing, gives a 502", async () => {
  expect((await setup({ fail: true }).ask({ message: "ok" })).status).toBe(502);
  expect((await setup({ reply: "" }).ask({ message: "ok" })).status).toBe(502);
});

test("without a key, the assistant is unavailable", async () => {
  expect((await setup({ createModel: () => null }).ask({ message: "ok" })).status).toBe(503);
});

test("each visitor has a limit per minute, which then opens again", async () => {
  let time = 0;
  const { ask } = setup({ now: () => time });
  for (let i = 0; i < LIMITS.perMinute; i += 1) {
    // eslint-disable-next-line no-await-in-loop
    expect((await ask({ message: "ok" })).status).toBe(200);
  }
  expect((await ask({ message: "ok" })).status).toBe(429);
  expect((await ask({ message: "ok" }, { ip: "b" })).status).toBe(200);
  time += 61 * 1000;
  expect((await ask({ message: "ok" })).status).toBe(200);
});

test("the calls of a day are capped, whoever asks", async () => {
  let time = 0;
  const { ask, calls } = setup({ perDay: 2, now: () => time });
  expect((await ask({ message: "ok" }, { ip: "1" })).status).toBe(200);
  expect((await ask({ message: "ok" }, { ip: "2" })).status).toBe(200);
  expect((await ask({ message: "ok" }, { ip: "3" })).status).toBe(503);
  expect(calls).toHaveLength(2);
  time += 25 * 60 * 60 * 1000;
  expect((await ask({ message: "ok" }, { ip: "3" })).status).toBe(200);
});
