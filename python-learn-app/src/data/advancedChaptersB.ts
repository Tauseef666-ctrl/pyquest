// Advanced "Mastery Track" chapters 30-34 (indices 29-33).
import type { Chapter } from "./types";

export const ADVANCED_CHAPTERS_B: Chapter[] = [
  {
    id: "async-concurrency",
    index: 29,
    title: "Async Python & Concurrency",
    xpReward: 180,
    theory: [
      {
        title: "Why Async?",
        content:
          "Most programs spend their time waiting: for a network response, a disk read or a timer. Threads and processes add parallelism, but async gives you cooperative concurrency: one thread juggles thousands of tasks and switches only at explicit await points.\n\nAn async function is declared with async def and returns a coroutine. You run coroutines inside an event loop with asyncio.run(main()). Calling an async function without awaiting it does nothing but create the coroutine object.\n\nUse async for I/O-bound work (HTTP calls, sockets, timers). For CPU-bound work, use multiprocessing instead: async does not make arithmetic faster.",
        codeExample: `import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return f"{name} done"\n\nasync def main():\n    results = await asyncio.gather(\n        fetch("alpha", 0.02),\n        fetch("beta", 0.01),\n        fetch("gamma", 0.03),\n    )\n    print(results)\n\nasyncio.run(main())`,
      },
      {
        title: "Tasks, Timeouts & Cancellation",
        content:
          "asyncio.gather runs several coroutines concurrently and returns their results in order. asyncio.create_task schedules a coroutine immediately so it can run alongside other work, and task.cancel() requests cancellation.\n\nasyncio.wait_for adds a deadline: if the coroutine does not finish in time, asyncio.TimeoutError is raised. Always add timeouts around network calls in production — a stuck request should not hang your whole program.\n\nasyncio.Queue lets producers and consumers communicate with backpressure. Worker tasks pull items, process them and push results; when the queue is full, put() waits.",
        codeExample: `import asyncio\n\nasync def slow():\n    await asyncio.sleep(0.5)\n\nasync def main():\n    try:\n        await asyncio.wait_for(slow(), timeout=0.01)\n    except asyncio.TimeoutError:\n        print("Timed out and recovered")\n\nasyncio.run(main())`,
      },
      {
        title: "Threads & Processes for CPU Work",
        content:
          "The threading module runs blocking I/O in background threads. concurrent.futures.ThreadPoolExecutor gives a clean futures API: submit tasks, then collect results with as_completed or map. The GIL limits one Python thread executing bytecode at a time, so threads shine for I/O, not pure computation.\n\nFor CPU-bound jobs use ProcessPoolExecutor, which runs functions in separate interpreter processes. Every argument and result must be picklable, and worker functions must live at module top level.\n\nA practical rule: async for new I/O-heavy code, threads for wrapping blocking libraries, processes for heavy CPU work. Never start from threads when asyncio fits — shared mutable state invites race conditions.",
        codeExample: `from concurrent.futures import ThreadPoolExecutor\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef simulate_io(n):\n    return n * n\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    results = list(pool.map(simulate_io, [2, 3, 4]))\nprint(results)`,
      },
    ],
    examples: [
      {
        title: "Gather Concurrently",
        description: "gather preserves the input order of results.",
        code: `import asyncio\n\nasync def work(n):\n    await asyncio.sleep(0.01 * n)\n    return n * 10\n\nasync def main():\n    values = await asyncio.gather(work(1), work(2), work(3))\n    print(values)\n\nasyncio.run(main())`,
        output: "[10, 20, 30]",
      },
      {
        title: "Timeout with wait_for",
        description: "A slow coroutine is cancelled when the timeout hits.",
        code: `import asyncio\n\nasync def slow():\n    await asyncio.sleep(0.3)\n    return "late"\n\nasync def main():\n    try:\n        await asyncio.wait_for(slow(), timeout=0.01)\n    except asyncio.TimeoutError:\n        print("timeout handled")\n\nasyncio.run(main())`,
        output: "timeout handled",
      },
      {
        title: "Producer & Consumer Queue",
        description: "Workers drain a queue and collect results.",
        code: `import asyncio\n\nasync def producer(q):\n    for n in range(1, 4):\n        await q.put(n)\n    await q.put(None)\n\nasync def worker(q, out):\n    while True:\n        item = await q.get()\n        if item is None:\n            break\n        out.append(item * item)\n\nasync def main():\n    q = asyncio.Queue()\n    out = []\n    await asyncio.gather(producer(q), worker(q, out))\n    print(out)\n\nasyncio.run(main())`,
        output: "[1, 4, 9]",
      },
    ],
    challenges: [
      {
        prompt:
          "Write an async function `double_later(n)` that sleeps 0.01 seconds and returns n * 2. Use asyncio.gather on 1, 2 and 3 inside main() and print the list of results.",
        starterCode: `import asyncio\n\nasync def double_later(n):\n    # Sleep briefly, then return n * 2\n    pass\n\nasync def main():\n    # gather three calls and print the list\n    pass\n\nasyncio.run(main())`,
        expectedOutput: "[2, 4, 6]",
        hints: [
          "await asyncio.sleep(0.01)",
          "return n * 2",
          "results = await asyncio.gather(double_later(1), double_later(2), double_later(3))",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Use asyncio.wait_for to enforce a 0.01s timeout on `slow_task()` (which sleeps 0.2s). Catch asyncio.TimeoutError and print 'Timeout caught', then print 'Recovered' after the try/except.",
        starterCode: `import asyncio\n\nasync def slow_task():\n    await asyncio.sleep(0.2)\n    return "done"\n\nasync def main():\n    # Use wait_for with timeout=0.01\n    pass\n\nasyncio.run(main())`,
        expectedOutput: "Timeout caught\nRecovered",
        hints: [
          "try: await asyncio.wait_for(slow_task(), timeout=0.01)",
          "except asyncio.TimeoutError: print('Timeout caught')",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Run three coroutines concurrently with asyncio.gather. Each returns its name after different sleeps: a (0.03s), b (0.01s), c (0.02s). Print the results in completion order by appending each to a shared list just before returning.",
        starterCode: `import asyncio\n\ncompleted = []\n\nasync def job(name, delay):\n    # Sleep, append name to completed, return name\n    pass\n\nasync def main():\n    # gather the three jobs and print completed\n    pass\n\nasyncio.run(main())`,
        expectedOutput: "['b', 'c', 'a']",
        hints: [
          "await asyncio.sleep(delay) then completed.append(name)",
          "gather(job('a', 0.03), job('b', 0.01), job('c', 0.02))",
          "Print completed, not the gather result",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What runs a top-level coroutine in Python 3.7+?",
        options: [
          "coroutine.run()",
          "asyncio.run(main())",
          "loop.start()",
          "await main()",
        ],
        answer: "asyncio.run(main())",
        explanation:
          "asyncio.run creates a new event loop, runs the coroutine until completion and closes the loop.",
      },
      {
        type: "code-output",
        question: "What does this code print?",
        code: `import asyncio\n\nasync def ping(n):\n    await asyncio.sleep(0.001)\n    return n\n\nasync def main():\n    print(await asyncio.gather(ping(1), ping(2)))\n\nasyncio.run(main())`,
        options: ["[1, 2]", "None", "[2, 1]", "RuntimeError"],
        answer: "[1, 2]",
        explanation:
          "gather returns results in the same order as the awaitables were passed.",
      },
      {
        type: "fill-blank",
        question:
          "Which asyncio function applies a timeout to an awaitable? `await asyncio.______(coro, timeout=5)`",
        answer: "wait_for",
        explanation:
          "asyncio.wait_for raises asyncio.TimeoutError if the awaitable does not finish in time.",
      },
    ],
    funTask: {
      title: "Async Download Simulator",
      description:
        "Simulate downloading three files concurrently with progress messages and a total time check.",
      instructions: [
        'Write `async def download(name, seconds)` that sleeps the given seconds, appends `f"{name}: done"` to a shared list, and returns the name.',
        "In main(), gather downloads of report.csv (0.03s), image.png (0.01s) and notes.txt (0.02s).",
        "Attempt a fourth download of slow.zip with asyncio.wait_for timeout 0.005 and catch TimeoutError — append 'slow.zip: timed out' to the list.",
        "Print each list entry on its own line. Completion order should be image.png, notes.txt, report.csv, slow.zip.",
      ],
      starterCode: `import asyncio\n\nlog = []\n\nasync def download(name, seconds):\n    # Sleep, record completion, return name\n    pass\n\nasync def main():\n    # Gather the three downloads, add the timeout case, print log\n    pass\n\nasyncio.run(main())`,
      expectedBehavior:
        "Prints the three finished downloads in completion order, followed by the timeout line.",
      hint: "Record the timeout line in the except block so it lands after the three gathers finish.",
    },
  },
  {
    id: "web-scraping",
    index: 30,
    title: "Web Scraping & Automation",
    xpReward: 180,
    theory: [
      {
        title: "How Scraping Works",
        content:
          "Web scraping is fetching HTML and extracting data from it. The polite workflow is: check the site's robots.txt and terms, identify your client with a User-Agent, rate-limit requests so you do not hammer the server, and cache pages you have already fetched.\n\nIn real projects you fetch with urllib.request or a library like requests/httpx. Then you parse with html.parser, BeautifulSoup or lxml. In PyQuest we work with HTML strings directly so every example runs offline.\n\nStart small: fetch one page, inspect its structure, and write a selector for one field. Avoid brittle selectors that depend on layout wrapper divs.",
        codeExample: `from html.parser import HTMLParser\n\nclass LinkCollector(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links = []\n        self.current = None\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "a":\n            self.current = dict(attrs).get("href")\n\n    def handle_data(self, data):\n        if self.current is not None and data.strip():\n            self.links.append((data.strip(), self.current))\n\n    def handle_endtag(self, tag):\n        if tag == "a":\n            self.current = None\n\np = LinkCollector()\np.feed('<a href="/docs">Docs</a> <a href="/blog">Blog</a>')\nprint(p.links)`,
      },
      {
        title: "Parsing HTML with HTMLParser",
        content:
          "html.parser is in the standard library. Subclass HTMLParser and override handle_starttag, handle_endtag and handle_data to build a tiny state machine. Track a flag or stack to collect text between matching tags.\n\nFor tables, collect rows on <tr> and cells on <td>/<th>. For metadata, capture <meta> attributes or the <title> text. Convert entities automatically? HTMLParser does this by default (convert_charrefs=True).\n\nBeautifulSoup has nicer CSS selectors, but the standard-library parser avoids dependencies and is fast enough for simple pages. The concepts — tags, attributes, text nodes — transfer directly.",
        codeExample: `from html.parser import HTMLParser\n\nclass TitleParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.in_title = False\n        self.title = ""\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "title":\n            self.in_title = True\n\n    def handle_endtag(self, tag):\n        if tag == "title":\n            self.in_title = False\n\n    def handle_data(self, data):\n        if self.in_title:\n            self.title += data\n\np = TitleParser()\np.feed(\"<html><head><title>PyQuest</title></head></html>\")\nprint(p.title)`,
      },
      {
        title: "Polite Automation",
        content:
          "Automation scripts should be idempotent (safe to re-run), rate-limited and respectful. Add a short delay between requests, handle HTTP errors and retries, and store results in a structured format such as JSON or CSV.\n\nurllib.parse helps clean URLs: urljoin resolves relative links, urlparse splits a URL into scheme, netloc, path and query, and quote/unquote handle special characters. Always validate and normalise scraped URLs before following them.\n\nRespect robots.txt, never scrape personal data without consent, and avoid login walls or paywalled content. When an official API exists, prefer it — the chapter on APIs shows why.",
        codeExample: `from urllib.parse import urljoin, urlparse\n\nbase = "https://example.com/docs/guide.html"\nfor link in ["intro.html", "/about", "https://other.org/x"]:\n    absolute = urljoin(base, link)\n    print(urlparse(absolute).netloc, absolute.split("/")[-1])`,
      },
    ],
    examples: [
      {
        title: "Extract All Links",
        description: "Collect anchor href and text pairs from an HTML snippet.",
        code: `from html.parser import HTMLParser\n\nclass Links(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.items = []\n        self.href = None\n        self.text = ""\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "a":\n            self.href = dict(attrs).get("href", "")\n            self.text = ""\n\n    def handle_data(self, data):\n        if self.href is not None:\n            self.text += data\n\n    def handle_endtag(self, tag):\n        if tag == "a" and self.href is not None:\n            self.items.append((self.text.strip(), self.href))\n            self.href = None\n\nhtml = '<nav><a href="/">Home</a><a href="/docs">Docs</a></nav>'\np = Links()\np.feed(html)\nprint(p.items)`,
        output: "[('Home', '/'), ('Docs', '/docs')]",
      },
      {
        title: "Parse a Table",
        description: "Read rows and cells from a simple HTML table.",
        code: `from html.parser import HTMLParser\n\nclass Table(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.rows, self.row, self.cell = [], None, None\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "tr":\n            self.row = []\n        elif tag in ("td", "th") and self.row is not None:\n            self.cell = ""\n\n    def handle_data(self, data):\n        if self.cell is not None:\n            self.cell += data\n\n    def handle_endtag(self, tag):\n        if tag in ("td", "th") and self.cell is not None:\n            self.row.append(self.cell.strip())\n            self.cell = None\n        elif tag == "tr" and self.row is not None:\n            self.rows.append(self.row)\n            self.row = None\n\nhtml = "<table><tr><th>Name</th><th>XP</th></tr><tr><td>Ada</td><td>90</td></tr></table>"\np = Table()\np.feed(html)\nprint(p.rows)`,
        output: "[['Name', 'XP'], ['Ada', '90']]",
      },
      {
        title: "Clean URLs with urllib.parse",
        description:
          "Join relative links and remove tracking query parameters.",
        code: `from urllib.parse import urljoin, urlparse, parse_qs, urlencode, urlunparse\n\ndef clean_url(base, link):\n    absolute = urljoin(base, link)\n    parts = urlparse(absolute)\n    query = {k: v for k, v in parse_qs(parts.query).items() if not k.startswith("utm_")}\n    return urlunparse(parts._replace(query=urlencode(query, doseq=True)))\n\nprint(clean_url("https://shop.example/items/", "../sale?utm_source=mail&page=2"))`,
        output: "https://shop.example/sale?page=2",
      },
    ],
    challenges: [
      {
        prompt:
          "Complete the HTMLParser subclass so it collects the text of every `<h2>` heading in `html` in order. Print the list of headings.",
        starterCode: `from html.parser import HTMLParser\n\nhtml = "<h1>Title</h1><h2>Intro</h2><p>text</p><h2>Details</h2>"\n\nclass HeadingParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.headings = []\n        self.inside = False\n        self.buffer = ""\n\n    def handle_starttag(self, tag, attrs):\n        # Detect entering an h2\n        pass\n\n    def handle_data(self, data):\n        # Collect text while inside h2\n        pass\n\n    def handle_endtag(self, tag):\n        # Save and reset when leaving h2\n        pass\n\np = HeadingParser()\np.feed(html)\nprint(p.headings)`,
        expectedOutput: "['Intro', 'Details']",
        hints: [
          "if tag == 'h2': self.inside = True; self.buffer = ''",
          "handle_data: if self.inside: self.buffer += data",
          "handle_endtag: if tag == 'h2': self.headings.append(self.buffer.strip()); self.inside = False",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Parse `url` with urllib.parse and print `netloc`, then `path`, then the query keys sorted alphabetically and joined by commas — each on its own line.",
        starterCode: `from urllib.parse import urlparse\n\nurl = "https://docs.python.org:443/3/library/urllib.parse.html?highlight=parse&q=url#urlparse"\n\n# Parse and print netloc, path, and sorted query keys (comma separated)`,
        expectedOutput:
          "docs.python.org:443\n/3/library/urllib.parse.html\nhighlight,q",
        hints: [
          "parts = urlparse(url)",
          "sorted(parse_qs(parts.query))",
          "print(parts.netloc); print(parts.path)",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          'Write `extract_prices(html)` that pulls every number inside `<span class="price">$N</span>` using a regex, converts them to floats and returns them. Print the list and the total for the sample HTML.',
        starterCode: `import re\n\nhtml = '<span class="price">$12.50</span><span class="price">$7</span><span class="note">free</span><span class="price">$30.00</span>'\n\ndef extract_prices(html):\n    # Use re.findall for span.price values and return floats\n    pass\n\nprices = extract_prices(html)\nprint(prices)\nprint(f"Total: {sum(prices):.2f}")`,
        expectedOutput: "[12.5, 7.0, 30.0]\nTotal: 49.50",
        hints: [
          "pattern = r'<span class=\"price\">\\$(\\d+(?:\\.\\d+)?)</span>'",
          "return [float(x) for x in re.findall(pattern, html)]",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which standard-library module parses HTML with a subclassable callback API?",
        options: ["xml.dom", "html.parser", "urllib.request", "csv"],
        answer: "html.parser",
        explanation:
          "Subclass HTMLParser and override handle_starttag, handle_endtag and handle_data.",
      },
      {
        type: "code-output",
        question: "What does this print?",
        code: `from urllib.parse import urljoin\nprint(urljoin("https://a.com/x/y", "../z"))`,
        options: [
          "https://a.com/x/z",
          "https://a.com/z",
          "https://a.com/x/y/z",
          "../z",
        ],
        answer: "https://a.com/z",
        explanation:
          "'..' removes the last segment of the base path ('x'), replacing 'y' with 'z'.",
      },
      {
        type: "spot-bug",
        question: "Why is this scraper impolite?",
        code: `while True:\n    page = fetch("https://example.com/data")\n    parse(page)`,
        options: [
          "HTMLParser cannot parse the page",
          "It ignores robots.txt and hammers the server with no delay",
          "while loops are slower than for loops",
          "The URL is missing a port",
        ],
        answer: "It ignores robots.txt and hammers the server with no delay",
        explanation:
          "Respect robots.txt and terms, add rate limiting and cache already-fetched pages.",
      },
    ],
    funTask: {
      title: "Scrape the Book Catalog",
      description:
        "Parse a small catalog page and report the cheapest and average price.",
      instructions: [
        'Given the HTML list of `<li class="book" data-price="12.5">Clean Code</li>` items in the starter code, subclass HTMLParser to collect (title, price) pairs.',
        "Ignore any `<li>` without the `book` class.",
        "Print each title with its price formatted to two decimals as `Title: $price`.",
        "Then print `Cheapest: <title>` and `Average: $<avg:.2f>` with 2 decimals.",
      ],
      starterCode: `from html.parser import HTMLParser\n\nhtml = """\n<ul>\n  <li class="book" data-price="12.5">Clean Code</li>\n  <li class="promo">Sale!</li>\n  <li class="book" data-price="30">Fluent Python</li>\n  <li class="book" data-price="7.5">Automate the Boring Stuff</li>\n</ul>\n"""\n\nclass BookParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.books = []\n\n    # TODO: collect (title, price)\n\np = BookParser()\np.feed(html)\n# TODO: print titles, cheapest and average`,
      expectedBehavior:
        "Prints each book with its price, the cheapest title, and the average price.",
      hint: "Check `class` contains 'book' via dict(attrs).get('class', '').split(); collect text between <li> and </li>.",
    },
  },
  {
    id: "apis-json-stdlib",
    index: 31,
    title: "APIs & JSON with urllib",
    xpReward: 180,
    theory: [
      {
        title: "REST APIs & HTTP Basics",
        content:
          "An API is a contract for exchanging data, most often JSON over HTTPS. You send an HTTP request (GET to read, POST to create, PUT/PATCH to update, DELETE to remove) to a URL, and receive a status code plus a body.\n\nStatus codes tell you what happened: 2xx success, 3xx redirect, 4xx your request is wrong (401 unauthenticated, 403 forbidden, 404 not found, 429 rate limited), 5xx the server failed. Read the status before trusting the body.\n\nNever hard-code API keys. Store them in environment variables and keep requests behind a small function so you can add headers, timeouts and error handling in one place.",
        codeExample: `# How a real request looks with urllib (network required):\n# from urllib.request import Request, urlopen\n# req = Request(url, headers={"User-Agent": "pyquest/2.0", "Accept": "application/json"})\n# with urlopen(req, timeout=10) as response:\n#     data = json.loads(response.read().decode("utf-8"))\n\n# PyQuest runs offline, so we exercise the same parsing with a local payload:\nimport json\npayload = '{"id": 7, "name": "Ada", "skills": ["python", "sql"]}'\ndata = json.loads(payload)\nprint(data["name"], data["skills"])`,
      },
      {
        title: "JSON Parsing & Validation",
        content:
          "json.loads turns text into Python dicts, lists, strings, numbers, booleans and None. json.dumps goes the other way: use indent=2 for readable output, sort_keys=True for stable diffs and ensure_ascii=False for non-ASCII text.\n\nAPI data is untrusted. Values may be missing, null or the wrong type. Validate before using: use .get() with defaults, check isinstance, and raise a clear ValueError when required fields are absent. A TypedDict or dataclass makes the expected shape explicit.\n\nJSON does not have tuples, sets, dates or Python objects. Store dates as ISO 8601 strings (2026-01-31T09:00:00Z) and convert to datetime after parsing.",
        codeExample: `import json\n\ndef parse_user(raw):\n    data = json.loads(raw)\n    if not isinstance(data, dict) or "id" not in data:\n        raise ValueError("user payload needs an id")\n    return {"id": int(data["id"]), "name": data.get("name") or "anonymous"}\n\nprint(parse_user('{"id": "42"}'))\nprint(json.dumps({"ok": True, "user": parse_user('{"id": 7, "name": "Ada"}')}, indent=2))`,
      },
      {
        title: "Offline-Friendly API Clients",
        content:
          "A robust client separates fetching from parsing. `fetch(url) -> dict` does the HTTP call and returns decoded JSON; `parse(data) -> list[Item]` validates and shapes it. Tests call parse() with fixtures and never touch the network.\n\nHandle errors by layer: network failures (URLError, timeout), HTTP errors (HTTPError with a status code), decode errors (JSONDecodeError) and schema errors (ValueError). Retry only idempotent GET requests, with exponential backoff and a retry cap.\n\nWhen offline or in demos, provide a fallback fixture so the UI still works. Show a clear message that cached data is being displayed rather than failing silently.",
        codeExample: `import json\nfrom datetime import datetime\n\nFIXTURE = '''{"posts": [{"id": 1, "title": "Hello", "published": "2026-01-05"}, {"id": 2, "title": "APIs", "published": "2026-02-10"}]}'''\n\ndef parse_posts(json_text):\n    data = json.loads(json_text)\n    posts = []\n    for item in data.get("posts", []):\n        if "id" not in item or "title" not in item:\n            continue\n        date = datetime.strptime(item["published"], "%Y-%m-%d").date()\n        posts.append({**item, "year": date.year})\n    return posts\n\nprint(parse_posts(FIXTURE))`,
      },
    ],
    examples: [
      {
        title: "Encode & Decode JSON",
        description: "Round-trip a dict through json.dumps and json.loads.",
        code: `import json\n\ndata = {"user": "ada", "level": 3, "topics": ["json", "urllib"]}\ntext = json.dumps(data, sort_keys=True)\nprint(text)\nprint(json.loads(text)["topics"][-1])`,
        output:
          '{"level": 3, "topics": ["json", "urllib"], "user": "ada"}\nurllib',
      },
      {
        title: "Handle Invalid JSON",
        description: "Catch JSONDecodeError and return a safe fallback.",
        code: `import json\n\ndef safe_loads(text):\n    try:\n        return json.loads(text)\n    except json.JSONDecodeError as err:\n        return {"error": err.msg, "position": err.pos}\n\nprint(safe_loads('{"ok": true'))`,
        output: "{'error': \"Expecting ',' delimiter\", 'position': 11}",
      },
      {
        title: "Build Query Strings Safely",
        description: "urlencode escapes spaces and special characters for you.",
        code: `from urllib.parse import urlencode\n\nparams = {"q": "python tutorial", "page": 2, "tag": "beginner"}\nprint(urlencode(params))`,
        output: "q=python+tutorial&page=2&tag=beginner",
      },
    ],
    challenges: [
      {
        prompt:
          "Parse the JSON string into Python data. Print the user's name, then print the number of completed todos and the titles of completed ones (one per line).",
        starterCode: `import json\n\ntext = '{"user": {"name": "Ada"}, "todos": [{"title": "Learn JSON", "done": true}, {"title": "Read docs", "done": false}, {"title": "Build API client", "done": true}]}'\n\ndata = json.loads(text)\n# Print name, completed count and completed titles`,
        expectedOutput: "Ada\n2\nLearn JSON\nBuild API client",
        hints: [
          "data['user']['name']",
          "done = [t for t in data['todos'] if t['done']]",
          "print(len(done)) then each title",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write `validate_todo(item)` that raises ValueError if 'title' is missing or empty, or if 'done' is not a bool. Return a normalised dict with title stripped and done defaulted to False. Test with the three items in the list and print 'valid' or 'invalid: <reason>'.",
        starterCode: `def validate_todo(item):\n    # Validate and normalise\n    pass\n\nitems = [{"title": "  Ship it  ", "done": True}, {"title": "", "done": False}, {"title": "Read", "done": "yes"}]\nfor item in items:\n    try:\n        print("valid:", validate_todo(item))\n    except ValueError as err:\n        print("invalid:", err)`,
        expectedOutput:
          "valid: {'title': 'Ship it', 'done': True}\ninvalid: title required\ninvalid: done must be bool",
        hints: [
          "title = item.get('title', '').strip()",
          "if not title: raise ValueError('title required')",
          "done = item.get('done', False); if not isinstance(done, bool): raise ValueError('done must be bool')",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          'Write `merge_pages(pages)` that takes a list of JSON strings, each `{"items": [...], "next": n|null}`, and returns one list of all items stopping at the first page where next is null. Print the merged ids for the three pages.',
        starterCode: `import json\n\npages = [\n    '{"items": [{"id": 1}], "next": 2}',\n    '{"items": [{"id": 2}, {"id": 3}], "next": 3}',\n    '{"items": [{"id": 4}], "next": null}',\n]\n\ndef merge_pages(pages):\n    # Follow pages until next is null\n    pass\n\nprint([item["id"] for item in merge_pages(pages)])`,
        expectedOutput: "[1, 2, 3, 4]",
        hints: [
          "for raw in pages: page = json.loads(raw); items.extend(page['items'])",
          "if page.get('next') is None: break",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which HTTP status code means the requested resource does not exist?",
        options: ["200", "301", "404", "500"],
        answer: "404",
        explanation:
          "4xx codes are client-side errors; 404 specifically means Not Found.",
      },
      {
        type: "code-output",
        question: "What does this print?",
        code: `import json\nprint(json.dumps({"b": 1, "a": [2]}, sort_keys=True))`,
        options: [
          '{"a": [2], "b": 1}',
          '{"b": 1, "a": [2]}',
          "{'a': [2], 'b': 1}",
          "[2] 1",
        ],
        answer: '{"a": [2], "b": 1}',
        explanation:
          "sort_keys=True orders keys alphabetically and dumps uses double quotes.",
      },
      {
        type: "fill-blank",
        question:
          "Which urllib.parse function converts a dict into a URL query string?",
        answer: "urlencode",
        explanation: "urlencode({'q': 'python'}) produces 'q=python'.",
      },
    ],
    funTask: {
      title: "Offline Weather Client",
      description:
        "Build a parse layer that turns an API-shaped JSON fixture into a readable forecast.",
      instructions: [
        "Parse the FIXTURE JSON in the starter code (a list of days with date, high, low and condition).",
        "Skip any day missing a date or with high < low.",
        "Print one line per valid day: `YYYY-MM-DD: <condition>, <low>-<high>C`.",
        "Print `Hottest: <date>` and `Average high: <avg:.1f>C` at the end.",
      ],
      starterCode: `import json\n\nFIXTURE = """\n{"days": [\n  {"date": "2026-03-01", "high": 18, "low": 9, "condition": "cloudy"},\n  {"date": "2026-03-02", "high": 23, "low": 12, "condition": "sunny"},\n  {"high": 10, "low": 4, "condition": "fog"},\n  {"date": "2026-03-03", "high": 5, "low": 8, "condition": "broken"},\n  {"date": "2026-03-04", "high": 20, "low": 11, "condition": "rain"}\n]}\n"""\n\ndata = json.loads(FIXTURE)\n# TODO: validate, print the forecast, hottest day and average high`,
      expectedBehavior:
        "Prints the three valid days in order, the hottest date and the average high.",
      hint: "Use .get() and check `'date' in day and day['high'] >= day['low']`; build a list of valid days first.",
    },
  },
  {
    id: "data-analysis",
    index: 32,
    title: "Data Analysis Basics",
    xpReward: 190,
    theory: [
      {
        title: "Reading CSV Files",
        content:
          "CSV is the lingua franca of tabular data. csv.reader yields rows as lists; csv.DictReader uses the header row so each row is a dict keyed by column name. Always open files with newline='' and encoding='utf-8'.\n\nReal data is messy. Numbers arrive as strings, missing values are empty strings or 'N/A', and column names have stray spaces. Write a small cleaning layer: strip keys, convert numbers with a helper that returns None on failure, and skip invalid rows explicitly.\n\nFor analysis in PyQuest, csv.reader over an io.StringIO works exactly like a file and runs offline. In scripts, wrap csv.reader around an open file or use pathlib read_text().",
        codeExample: `import csv, io\n\nraw = "name,score\\nAda,90\\nGrace,85\\nLinus,77\\n"\nrows = list(csv.DictReader(io.StringIO(raw)))\nfor row in rows:\n    row["score"] = int(row["score"])\nprint(sum(r["score"] for r in rows) / len(rows))`,
      },
      {
        title: "Statistics that Tell the Truth",
        content:
          "The statistics module gives mean, median, mode, variance, stdev, quantiles and more. Mean is sensitive to outliers; median is robust. Reporting both, plus the minimum and maximum, quickly reveals skewed data.\n\nstatistics.pstdev computes population standard deviation (divide by N) and stdev computes sample standard deviation (divide by N-1). Use pstdev when your data is the whole population and stdev when it is a sample.\n\nBe careful with empty inputs: mean([]) raises StatisticsError. Guard with early returns or defaults. Correlation does not imply causation — always sanity-check surprising conclusions.",
        codeExample: `import statistics as st\n\nscores = [72, 85, 90, 66, 100, 85]\nprint(f"mean={st.mean(scores):.1f} median={st.median(scores):.1f} mode={st.mode(scores)}")\nprint(f"stdev={st.stdev(scores):.2f} range={max(scores) - min(scores)}")`,
      },
      {
        title: "Grouping & Simple Reports",
        content:
          "Most analysis is group, aggregate, sort, present. Read rows, group values with a dict of lists (or collections.defaultdict(list)), compute per-group statistics, and sort the groups by the metric you want to highlight.\n\nFiltering before aggregating matters: decide explicitly which rows are valid and document it. Percentages need a denominator — compute totals once and guard against zero.\n\nFinish with a readable presentation: format floats consistently, align columns with f-strings like f'{name:<10}{value:>6.1f}', and include units. Good formatting catches errors as often as it makes output pretty.",
        codeExample: `import statistics as st\nfrom collections import defaultdict\n\nsales = [("north", "book", 12), ("south", "book", 8), ("north", "pen", 30), ("south", "pen", 15)]\nby_region = defaultdict(list)\nfor region, product, amount in sales:\n    by_region[region].append(amount)\nfor region, amounts in sorted(by_region.items()):\n    print(f"{region:<6} total={sum(amounts):>3} avg={st.mean(amounts):.1f}")`,
      },
    ],
    examples: [
      {
        title: "CSV to Dictionaries",
        description: "DictReader turns each row into a dict keyed by header.",
        code: `import csv, io\n\ndata = "city,population\\nLagos,15388000\\nCairo,10200000\\nNairobi,4400000\\n"\nfor row in csv.DictReader(io.StringIO(data)):\n    print(row["city"], int(row["population"]) // 1000000, "million")`,
        output: "Lagos 15 million\nCairo 10 million\nNairobi 4 million",
      },
      {
        title: "Mean, Median, Mode",
        description:
          "When one outlier skews the mean, the median stays stable.",
        code: `import statistics as st\n\ndata = [10, 12, 11, 14, 13, 12, 100]\nprint(f"mean={st.mean(data):.2f}")\nprint(f"median={st.median(data):.1f}")\nprint(f"mode={st.mode(data)}")`,
        output: "mean=24.57\nmedian=12.0\nmode=12",
      },
      {
        title: "Quartiles & Outlier Check",
        description: "quantiles divides sorted data into equal parts.",
        code: `import statistics as st\n\nvalues = [2, 4, 4, 4, 5, 5, 7, 9]\nq1, q2, q3 = st.quantiles(values, n=4)\nprint(f"Q1={q1} Q2={q2} Q3={q3}")`,
        output: "Q1=4.0 Q2=4.5 Q3=6.5",
      },
    ],
    challenges: [
      {
        prompt:
          "Given the CSV of students and scores, parse it with csv.DictReader and print the average score rounded to 1 decimal place and the highest scorer (name) on the next line.",
        starterCode: `import csv, io\n\nraw = """name,score\nAda,92\nGrace,88\nLinus,79\nMargaret,95\n"""\nrows = list(csv.DictReader(io.StringIO(raw)))\n# Print avg (1 decimal) and top scorer's name`,
        expectedOutput: "Avg: 88.5\nTop: Margaret",
        hints: [
          "scores = [int(r['score']) for r in rows]",
          "best = max(rows, key=lambda r: int(r['score']))",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Clean the sales data: ignore rows with an empty amount or negative amount. Then group totals by region and print `region: total` sorted by total descending (ties alphabetically).",
        starterCode: `import csv, io\nfrom collections import defaultdict\n\nraw = """region,amount\nnorth,10\nsouth,5\nnorth,\neast,20\nsouth,-3\nwest,15\n"""\nrows = list(csv.DictReader(io.StringIO(raw)))\n# Clean and aggregate`,
        expectedOutput: "east: 20\nwest: 15\nnorth: 10\nsouth: 5",
        hints: [
          "Skip rows where amount.strip() == ''",
          "Convert to int; skip if negative",
          "sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write `summarize(values)` that returns a dict with keys min, max, mean, median and stdev (sample), rounding floats to 2 decimals (keep ints for min/max). Print the dict for the sample data. Use statistics.",
        starterCode: `import statistics as st\n\ndata = [4, 8, 15, 16, 23, 42]\n\ndef summarize(values):\n    # Return the summary dict\n    pass\n\nprint(summarize(data))`,
        expectedOutput:
          "{'min': 4, 'max': 42, 'mean': 18.0, 'median': 15.5, 'stdev': 13.49}",
        hints: [
          "round(st.mean(values), 2), round(st.median(values), 2)",
          "round(st.stdev(values), 2)",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which statistics function computes the population standard deviation?",
        options: ["stdev", "pstdev", "variance", "pquantiles"],
        answer: "pstdev",
        explanation:
          "pstdev divides by N (population); stdev divides by N-1 (sample).",
      },
      {
        type: "code-output",
        question: "What does this code print?",
        code: `import csv, io\nrows = list(csv.DictReader(io.StringIO("a,b\\n1,x\\n2,y\\n")))\nprint(rows[1]["b"], len(rows))`,
        options: ["y 2", "x 2", "y 1", "2 y"],
        answer: "y 2",
        explanation:
          "DictReader keys each row by header; rows[1]['b'] is 'y' and there are 2 rows.",
      },
      {
        type: "fill-blank",
        question:
          "Which statistics function finds the middle value of sorted data (averaging the two middle values for even counts)?",
        answer: "median",
        explanation:
          "statistics.median returns the middle value or the mean of the two middle values.",
      },
    ],
    funTask: {
      title: "Grade Book Report",
      description:
        "Analyse a CSV of quiz scores and print a clean per-student and per-question report.",
      instructions: [
        "Read the CSV in starter code with csv.DictReader. Columns: student, then q1, q2, q3, q4 scores out of 10.",
        "For each student print `name: total/40 (avg%)` where avg% is total/40*100 rounded to 1 decimal.",
        "Compute each question's class average (1 decimal) and print `q1 avg: X` style lines.",
        "Print the class median total using statistics.median, formatted as `class median: X`.",
      ],
      starterCode: `import csv, io, statistics as st\n\nraw = """student,q1,q2,q3,q4\nAda,9,8,10,7\nGrace,10,9,9,10\nLinus,6,7,8,7\nMargaret,9,10,9,10\n"""\nrows = list(csv.DictReader(io.StringIO(raw)))\n# TODO: print student lines, question averages and class median`,
      expectedBehavior:
        "Prints four student summaries, four question averages, and the median total.",
      hint: "Convert question values with int(row[q]) for q in ('q1','q2','q3','q4').",
    },
  },
  {
    id: "git-cli",
    index: 33,
    title: "Git & CLI for Python Developers",
    xpReward: 190,
    theory: [
      {
        title: "Git Essentials",
        content:
          "Git tracks snapshots of your project. The daily loop is: git status to see changes, git add <files> to stage, git commit -m 'message' to snapshot, and git push to share. Branches let you work on features in isolation before merging back to main.\n\nA good commit does one logical thing and has a message that explains why. Write imperative subject lines under ~50 characters ('Add score validation', not 'fixed stuff'), and use the body for context. Commit early and often; push at least daily.\n\nA .gitignore keeps generated files, secrets and virtual environments out of history. Never commit tokens, .env files or private keys — once pushed, assume they are compromised and rotate them.",
        codeExample: `# Typical start of a new project (run in a real terminal):\n# git init\n# git add .\n# git commit -m "Initial project skeleton"\n# git branch -M main\n# git remote add origin git@github.com:you/project.git\n# git push -u origin main\n\nimport shlex\ncmd = shlex.split("git commit -m \\"Add score validation\\"")\nprint(cmd[0], cmd[1], cmd[3])`,
      },
      {
        title: "Building CLI Tools with argparse",
        content:
          "argparse turns command-line arguments into validated attributes. Define a parser with a description, add positional and optional arguments with types, defaults and choices, then call parse_args(). Help text and error messages are generated for you.\n\nUse subcommands (add_subparsers) when a tool has several verbs, like `tool add` and `tool list`. Use action='store_true' for boolean flags and type=Path for files. Custom type functions raise argparse.ArgumentTypeError for clear messages.\n\nKeep business logic in functions that take plain parameters, and test them without parsing argv. CLI parsing stays a thin layer at the edge of the program.",
        codeExample: `import argparse\n\ndef build_parser():\n    p = argparse.ArgumentParser(prog="todo", description="Manage tasks")\n    sub = p.add_subparsers(dest="command", required=True)\n    add = sub.add_parser("add", help="add a task")\n    add.add_argument("title")\n    add.add_argument("--priority", type=int, choices=[1, 2, 3], default=2)\n    return p\n\nparser = build_parser()\nargs = parser.parse_args(["add", "Write tests", "--priority", "1"])\nprint(args.command, args.title, args.priority)`,
      },
      {
        title: "Scripts, Exit Codes & Process Hygiene",
        content:
          "A Python CLI starts with shebang `#!/usr/bin/env python3` and an `if __name__ == '__main__': main()` guard. main() returns an exit code: 0 for success, non-zero for failures. sys.exit(main()) propagates it so shell scripts and CI can react.\n\nUse sys.stdin, sys.stdout and sys.stderr deliberately: data to stdout, diagnostics and progress to stderr, so piping works (`tool list | grep done`). Handle KeyboardInterrupt gracefully and never swallow unexpected exceptions silently.\n\nUse shlex.split when you need to tokenise shell-like command strings safely, and avoid shell=True with subprocess. Prefer pathlib over string paths, and log to stderr with the logging module instead of print for real tools.",
        codeExample: `import shlex, sys\n\ndef parse_flags(command):\n    parts = shlex.split(command)\n    flags = [p for p in parts if p.startswith("--")]\n    return parts[0], flags\n\nprogram, flags = parse_flags('quest run --verbose --fast "my script.py"')\nprint(program, flags)\nprint("done", file=sys.stderr)`,
      },
    ],
    examples: [
      {
        title: "Safe Command Tokenising",
        description: "shlex.split handles quoted arguments with spaces.",
        code: `import shlex\n\nparts = shlex.split('git commit -m "Add new feature" --amend')\nprint(parts)\nprint("subject:", parts[3])`,
        output:
          "['git', 'commit', '-m', 'Add new feature', '--amend']\nsubject: Add new feature",
      },
      {
        title: "argparse with Subcommands",
        description:
          "parse_args accepts an explicit list, which is easy to test.",
        code: `import argparse\n\np = argparse.ArgumentParser(prog="notes", add_help=False)\nsub = p.add_subparsers(dest="action", required=True)\nnew = sub.add_parser("new")\nnew.add_argument("text")\nlist_cmd = sub.add_parser("list")\nlist_cmd.add_argument("--limit", type=int, default=10)\n\na = p.parse_args(["new", "buy milk"])\nb = p.parse_args(["list", "--limit", "5"])\nprint(a.action, a.text)\nprint(b.action, b.limit)`,
        output: "new buy milk\nlist 5",
      },
      {
        title: "Writing a .gitignore",
        description: "Filter ignored patterns from a list of project files.",
        code: `import fnmatch\n\npatterns = [".venv/", "__pycache__/", "*.pyc", ".env", "dist/"]\nfiles = [".env", "app.py", "dist/index.html", "notes.txt"]\n\nignored = [f for f in files if any(fnmatch.fnmatch(f, p.rstrip("/")) or (p.endswith("/") and f.startswith(p)) for p in patterns)]\nprint(ignored)`,
        output: "['.env', 'dist/index.html']",
      },
    ],
    challenges: [
      {
        prompt:
          "Use shlex.split to tokenise the command string. Print the command name, then the number of arguments, then each argument on its own line.",
        starterCode: `import shlex\n\ncommand = 'quest run --verbose --output "my report.txt" main.py'\nparts = shlex.split(command)\n# Print command, argument count, then arguments`,
        expectedOutput:
          "quest\n5\nrun\n--verbose\n--output\nmy report.txt\nmain.py",
        hints: [
          "parts[0] is the command",
          "len(parts) - 1 arguments",
          "for arg in parts[1:]: print(arg)",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Build an argparse parser `prog='calc'` with a required positional `operation` restricted to add/sub/mul, and two optional float arguments `--a` and `--b` (both default 0). Parse `['mul', '--a', '6', '--b', '7']`, compute the result and print `mul 6.0 7.0 = 42.0`.",
        starterCode: `import argparse\n\n# Build parser and parse args, then compute and print the result`,
        expectedOutput: "mul 6.0 7.0 = 42.0",
        hints: [
          "p.add_argument('operation', choices=['add', 'sub', 'mul'])",
          "p.add_argument('--a', type=float, default=0)",
          "Use a dict of lambdas or if/elif for the operation",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a `run(args)` function that validates a commit message: 1-50 chars, starts with an uppercase letter, no trailing period. Return (True, 'ok') or (False, reason). Test with the three messages in the list and print `ok` or `invalid: <reason>`.",
        starterCode: `def validate_message(message):\n    # Return (ok, reason)\n    pass\n\nmessages = ["Add login flow", "fix stuff.", "Add a really long commit subject line that goes past fifty characters"]\nfor msg in messages:\n    ok, reason = validate_message(msg)\n    print("ok" if ok else f"invalid: {reason}")`,
        expectedOutput: "ok\ninvalid: must start uppercase\ninvalid: too long",
        hints: [
          "Check length first: if len(message) > 50: return False, 'too long'",
          "if not message or not message[0].isupper(): return False, 'must start uppercase'",
          "if message.endswith('.'): return False, 'no trailing period'",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which argparse action creates a boolean flag that is True when present?",
        options: ["store_true", "append", "count", "store_const"],
        answer: "store_true",
        explanation:
          "action='store_true' sets the value to True when the flag is supplied, False otherwise.",
      },
      {
        type: "code-output",
        question: "What does this print?",
        code: `import shlex\nprint(len(shlex.split('tool -m "two words"')))`,
        options: ["3", "4", "2", "5"],
        answer: "3",
        explanation:
          "The tokens are 'tool', '-m' and 'two words' — quotes group the spaces.",
      },
      {
        type: "mcq",
        question: "Why should secrets like API keys never be committed to git?",
        options: [
          "They slow down git push",
          "Once in history they remain recoverable even after deletion",
          "Python cannot read them from git",
          "Git does not support .env files",
        ],
        answer: "Once in history they remain recoverable even after deletion",
        explanation:
          "History is copied everywhere; treat leaked secrets as compromised and rotate them.",
      },
    ],
    funTask: {
      title: "Quest Task CLI",
      description:
        "Build a tiny argparse-powered task manager that runs against a list of saved tasks and prints a report.",
      instructions: [
        "Define tasks as dicts with title, done (bool) and priority (1-3).",
        "Build an argparse parser with subcommands: `add` (title, --priority int default 2), `done` (title), `list` (--all flag).",
        "Simulate calls by parsing three argument lists: ['add', 'Ship release', '--priority', '1'], ['done', 'Write tests'], ['list', '--all'].",
        "Apply the parsed commands to the tasks list. Print each command's effect: 'added: <title> (p<priority>)', 'completed: <title>', then for list print each task as '[x] title' or '[ ] title' (pending only unless --all).",
      ],
      starterCode: `import argparse\n\ntasks = [\n    {"title": "Write tests", "done": False, "priority": 2},\n    {"title": "Read docs", "done": True, "priority": 3},\n]\n\n# TODO: build parser, apply three parsed command lists, print results`,
      expectedBehavior:
        "Prints added, completed, and the full task list with checkboxes after the commands are applied.",
      hint: "parse_args can be called multiple times on the same parser with different lists.",
    },
  },
];
