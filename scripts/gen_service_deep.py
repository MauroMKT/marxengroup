import asyncio, json, os, re, sys
from dotenv import load_dotenv
load_dotenv('/app/backend/.env')
from emergentintegrations.llm.chat import LlmChat, UserMessage

SRC = open('/app/frontend/src/data/services.js').read()
RX = re.compile(r"slug: '([a-z0-9-]+)',\s*icon: \w+,\s*title: \{\s*it: '((?:\\.|[^'\\])*)'.*?body: \{\s*it:\s*'((?:\\.|[^'\\])*)'", re.S)
items = RX.findall(SRC)
print(len(items), 'services', file=sys.stderr)

PROMPT = """You write website copy for Marxen Group, an international consultancy (marketing management & digital transformation, business development, integrated management systems ISO/QHSE), working in 9 languages across Europe, the Americas and the Caucasus.
Service: "{title}". Short description: "{body}".
Write richer content for this service page, in Italian (it) and English (en). Plain, elegant, concrete business language, short sentences, no jargon overload, no invented statistics, no guaranteed results, no client names.
Return ONLY JSON:
{{"overview":[{{"it":"...","en":"..."}},{{"it":"...","en":"..."}}],
"for_who":[{{"it":"...","en":"..."}} x3],
"outcomes":[{{"t":{{"it":"...","en":"..."}},"b":{{"it":"...","en":"..."}}}} x3],
"timing":{{"it":"...","en":"..."}},
"faq":[{{"q":{{"it":"...","en":"..."}},"a":{{"it":"...","en":"..."}}}} x2]}}
overview: 2 paragraphs of 45-65 words explaining what the service is and how Marxen works on it. for_who: 3 short client profiles (max 14 words each). outcomes: 3 benefits, title max 5 words, body max 25 words. timing: one sentence on typical duration/engagement (use ranges like "6-10 settimane"). faq: 2 questions a buyer would ask, answers max 45 words."""

def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', ' ')

def pair(d, ind):
    return f"{{\n{ind}  it: '{esc(d['it'])}',\n{ind}  en: '{esc(d['en'])}',\n{ind}}}"

async def gen(slug, title, body, sem):
    async with sem:
        for _ in range(3):
            chat = LlmChat(api_key=os.environ['EMERGENT_LLM_KEY'], session_id=f'deep-{slug}', system_message='Return only valid JSON.').with_model('anthropic', 'claude-sonnet-5-5')
            r = await chat.send_message(UserMessage(text=PROMPT.format(title=title, body=body.replace("\\'", "'"))))
            try:
                return slug, json.loads(r[r.index('{'):r.rindex('}') + 1])
            except Exception as e:
                print('retry', slug, e, file=sys.stderr)
        raise RuntimeError(slug)

async def main():
    sem = asyncio.Semaphore(6)
    res = await asyncio.gather(*[gen(s, t, b, sem) for s, t, b in items])
    out = ["// Per sub-service extended content. {it,en} pairs are auto-translated.", "", "export const SERVICE_DEEP = {"]
    for slug, d in res:
        i = '    '
        out.append(f"  '{slug}': {{")
        out.append(f"{i}overview: [" + ", ".join(pair(x, i) for x in d['overview']) + "],")
        out.append(f"{i}forWho: [" + ", ".join(pair(x, i) for x in d['for_who']) + "],")
        out.append(f"{i}outcomes: [" + ", ".join(f"{{ t: {pair(x['t'], i)}, b: {pair(x['b'], i)} }}" for x in d['outcomes']) + "],")
        out.append(f"{i}timing: {pair(d['timing'], i)},")
        out.append(f"{i}faq: [" + ", ".join(f"{{ q: {pair(x['q'], i)}, a: {pair(x['a'], i)} }}" for x in d['faq']) + "],")
        out.append("  },")
    out.append("};")
    out.append("""
export const DEEP_TEXT = {
  overview: { it: 'Il servizio', en: 'The service' },
  for_who: { it: 'Per chi è', en: 'Who it is for' },
  outcomes: { it: 'Cosa ottieni', en: 'What you get' },
  timing: { it: 'Tempi', en: 'Timing' },
  faq: { it: 'Domande su questo servizio', en: 'Questions about this service' },
};
""")
    open('/app/frontend/src/data/serviceDeep.js', 'w').write("\n".join(out))

asyncio.run(main())
