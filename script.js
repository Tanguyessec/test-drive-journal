/* =========================================================
   Test Drive Journal — Digital Platforms Test Drive (ESSEC)
   ---------------------------------------------------------
   To add a new session after a class:
   1. Copy one object in SESSIONS below (or fill an "upcoming" one)
   2. Set status: "done", add takeaways + games
   3. git commit + push → Vercel redeploys automatically
   ========================================================= */

const CONFIG = {
  studentName: "Tanguy",               // ← change if needed
  course: "Digital Platforms Test Drive",
  school: "ESSEC Business School · MSc Marketing Management & Digital",
  lecturer: "Madina Kalyayeva",
  term: "Oct – Dec 2026",
};

/* ---------------- Game definitions ----------------
   Types:
   - quiz:  { type:"quiz", title, intro, questions:[{q, options:[], answer:index, why}] }
   - sort:  { type:"sort", title, intro, buckets:[{id,name,desc}], items:[{label,bucket}] }
   - order: { type:"order", title, intro, steps:[ "...", "..." ] }  (steps listed in the correct order)
--------------------------------------------------- */

const SESSIONS = [
  {
    id: "session-1",
    status: "done",
    guest: false,
    short: "S1 · Platform types",
    number: "Session 1",
    date: "3 Oct 2026",
    title: "Digital Marketing Platform Types in the AI Era",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer · MD, Tilt Creative Agency" }],
    lead:
      "Kick-off session: why platforms change so fast, how Singaporeans actually use social media, how AI is reshaping every part of the marketing stack, and the 10 types of digital marketing platforms brands combine.",
    stats: [
      { value: "5.33M", label: "social media users in Singapore (90.6% of population)" },
      { value: "17 h", label: "per week on social, across 7.4 platforms" },
      { value: "1 in 3", label: "Singaporeans use ChatGPT every month" },
      { value: "71.1%", label: "of SG online adults worry about real vs fake" },
    ],
    takeaways: [
      {
        title: "The AI shift",
        points: [
          "Search → answers: AI Overviews, ChatGPT and Perplexity answer before anyone clicks, so brands compete to be cited.",
          "Targeting → AI buying: Advantage+, Performance Max and Smart+ pick audience, placement and budget. Your creative is the targeting.",
          "Production → GenAI: Veo, Runway, Kling, Firefly and Symphony turn one idea into hundreds of versions.",
          "Trust is the new currency: label AI content and protect authenticity.",
        ],
      },
      {
        title: "10 platform types",
        points: [
          "Social media · Influencer & creator · Content & GenAI production · Email, CRM & messaging · Search (SEO, SEM & GEO).",
          "Programmatic & retail media · Affiliate & social commerce · Mobile & super-apps · Automation & AI agents · Analytics & measurement.",
          "Each one mixes paid, organic and hybrid tactics, and the best campaigns combine several.",
        ],
      },
      {
        title: "SEA examples worth remembering",
        points: [
          "Agoda made its 2025 Singapore flight ads in-house with GenAI and ran them on YouTube, Meta and TikTok.",
          "Video & live commerce = 32% of SEA platform e-commerce GMV in 2025; TikTok Shop SEA GMV doubled to US$45.6B.",
          "Watch-out: McDonald's Netherlands pulled its AI Christmas ad after an “AI slop” backlash — efficiency is not the brief.",
        ],
      },
      {
        title: "Strategy vocabulary",
        points: [
          "Campaign: a planned series of content over a set period, designed for a measurable outcome.",
          "Strategy, channel management, ad campaigns, data collection and benchmarking each answer a different question.",
          "Without 3rd-party tracking: build 1st-party data, use contextual targeting and data clean rooms.",
          "New metric family: AI visibility — share of AI answers that mention your brand.",
        ],
      },
    ],
    reflection:
      "What stuck with me: targeting has quietly moved from the media plan to the creative. If the algorithm finds the audience, the marketer's job is to feed it many strong, honest creative variations and to measure what really worked independently of the platform's own dashboard.",
    games: [
      {
        type: "quiz",
        title: "Name that platform type",
        intro: "Each case comes from the Session 1 slides. Which of the 10 platform types does it illustrate?",
        questions: [
          {
            q: "Lazada runs Google Ads in Indonesia on terms like “best Ramadan discounts”.",
            options: ["Search: SEO, SEM & GEO", "Programmatic & retail media", "Email, CRM & messaging", "Mobile & super-apps"],
            answer: 0,
            why: "Paying for high-intent search terms is SEM — part of the Search platform type.",
          },
          {
            q: "Guardian pays SG beauty influencers who embed referral links in YouTube vlogs and IG posts.",
            options: ["Content marketing", "Affiliate & social commerce", "Programmatic & retail media", "Analytics & measurement"],
            answer: 1,
            why: "Referral links paid on performance = affiliate & social commerce.",
          },
          {
            q: "Zalora's “Wishlist Reminders” bring customers back to buy saved items.",
            options: ["Social media marketing", "Mobile & super-apps", "Email, CRM & messaging", "Influencer marketing"],
            answer: 2,
            why: "Retention built on 1st-party data is the core of email, CRM & messaging.",
          },
          {
            q: "DBS's digibot resolves 9 in 10 customer queries without follow-up.",
            options: ["Marketing automation & AI agents", "Search: SEO, SEM & GEO", "Content & GenAI production", "Analytics & measurement"],
            answer: 0,
            why: "Automation has moved from triggers to agents that handle service around the clock.",
          },
          {
            q: "WPP Media x GrabAds used anonymised transaction + location signals to plan media across 6 SEA markets.",
            options: ["Influencer & creator", "Programmatic & retail media", "Affiliate & social commerce", "Email, CRM & messaging"],
            answer: 1,
            why: "Retail media puts ads next to real purchase data.",
          },
          {
            q: "Google opened its open-source Meridian marketing-mix model to all advertisers.",
            options: ["Programmatic & retail media", "Marketing automation", "Analytics & measurement", "Search"],
            answer: 2,
            why: "Marketing-mix modelling is about independent proof of what worked.",
          },
          {
            q: "Which of these is a GEO (Generative Engine Optimisation) tactic?",
            options: [
              "Buying more pre-roll ads",
              "Clear answers, FAQs, structured data and third-party mentions",
              "Sending more push notifications",
              "Increasing the email frequency",
            ],
            answer: 1,
            why: "GEO = making your content the kind AI tools quote and link to.",
          },
          {
            q: "With an AI summary on the page, how often do users click a search result (Pew, 2025)?",
            options: ["About 30%", "About 15%", "About 8%", "About 1%"],
            answer: 2,
            why: "8% with an AI summary vs 15% without — answers come before clicks.",
          },
        ],
      },
      {
        type: "sort",
        title: "Sort the metrics",
        intro: "Benchmarking uses different metric families. Tap a metric, then tap the family it belongs to.",
        buckets: [
          { id: "trans", name: "Transactional", desc: "Sales & conversions" },
          { id: "comp", name: "Competitive", desc: "Versus the market" },
          { id: "eng", name: "Engagement", desc: "Interactions" },
          { id: "perc", name: "Perceptual", desc: "How customers feel" },
          { id: "ai", name: "AI visibility", desc: "Presence in AI answers" },
        ],
        items: [
          { label: "Conversion rate", bucket: "trans" },
          { label: "Revenue", bucket: "trans" },
          { label: "Share of voice", bucket: "comp" },
          { label: "Market share", bucket: "comp" },
          { label: "Email open rate", bucket: "eng" },
          { label: "Click-throughs", bucket: "eng" },
          { label: "Net Promoter Score", bucket: "perc" },
          { label: "Customer satisfaction score", bucket: "perc" },
          { label: "Share of AI answers mentioning the brand", bucket: "ai" },
          { label: "AI-assistant referral traffic", bucket: "ai" },
        ],
      },
    ],
  },

  {
    id: "session-2",
    status: "done",
    guest: false,
    short: "S2 · Tools & media buying",
    number: "Session 2",
    date: "9 Oct 2026",
    title: "Digital Marketing Tools & Media Buying",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer" }],
    lead:
      "The tools marketers use to plan, buy, automate and measure — from single-purpose point tools to suites and AI agents — plus each social platform's own ad tools and the difference between organic and paid media.",
    stats: [
      { value: "15,505", label: "martech products in 2026 (+0.79%, “peak martech”)" },
      { value: "3–5%", label: "of Instagram followers reached by an organic post" },
      { value: "~1%", label: "organic reach on Facebook" },
      { value: "460M+", label: "TikTok users in Southeast Asia" },
    ],
    takeaways: [
      {
        title: "Four types of tools + an AI layer",
        points: [
          "Point tools do one job very well (Mailchimp, Meltwater, Brand24).",
          "Platforms cover one or two areas and open an API (Salesforce Data 360).",
          "Suites bundle several products from one provider (Adobe Marketo Engage, Oracle Eloqua, HubSpot).",
          "Hubs centralise operations, collaboration, data integration and analytics.",
          "On top: copilots (ChatGPT, Claude, Gemini) and agents (Agentforce, Meta Business Agent, Google Ask Advisor).",
        ],
      },
      {
        title: "Platform-native ad tools",
        points: [
          "TikTok: Symphony (AI creative), Spark Ads (boost creators' posts), Smart+ & GMV Max.",
          "Meta: Advantage+ audience, creative and campaign budget; Business Agent selling on WhatsApp, IG & Messenger.",
          "LinkedIn: job-title targeting, Thought Leader Ads, Lead Gen Forms, Message Ads.",
          "YouTube: skippable in-stream (skip after 5 s), Demand Gen, Peak Points (Gemini). X: Grok in Ads Manager.",
        ],
      },
      {
        title: "Organic vs paid",
        points: [
          "Organic builds relationships, brand voice and community — but reach is tiny.",
          "Paid “rents premium space”: boosted posts, targeted campaigns, creator partnership ads, AI-automated campaigns.",
          "Paid only delivers while you keep funding it — so you need both.",
        ],
      },
      {
        title: "New channels on the radar",
        points: [
          "Threads ads (Jan 2026), Pinterest Performance+, Reddit (often cited by AI answers).",
          "ChatGPT Ads live in Singapore since 23 Sep 2026.",
          "Retail media: Shopee Ads, Lazada Sponsored Solutions, TikTok Shop, GrabAds.",
          "Rule: test small, measure incrementality, then scale.",
        ],
      },
    ],
    reflection:
      "Key idea for me: pick tools that share clean data with each other — AI is only as good as what it can connect to. And on TikTok today, reach is easy to prove; incremental sales are much harder, which is why independent measurement matters.",
    games: [
      {
        type: "sort",
        title: "Point tool, platform, suite or agent?",
        intro: "Tap a tool, then tap the category it belongs to.",
        buckets: [
          { id: "point", name: "Point tool", desc: "One specific function" },
          { id: "platform", name: "Platform", desc: "Broad, 1–2 areas, API" },
          { id: "suite", name: "Suite", desc: "Several products, one provider" },
          { id: "agent", name: "AI agent", desc: "Takes a goal and acts" },
        ],
        items: [
          { label: "Mailchimp", bucket: "point" },
          { label: "Meltwater", bucket: "point" },
          { label: "Brand24", bucket: "point" },
          { label: "Salesforce Data 360", bucket: "platform" },
          { label: "Adobe Marketo Engage", bucket: "suite" },
          { label: "Oracle Eloqua", bucket: "suite" },
          { label: "HubSpot", bucket: "suite" },
          { label: "Salesforce Agentforce", bucket: "agent" },
          { label: "Meta Business Agent", bucket: "agent" },
          { label: "Google Ask Advisor", bucket: "agent" },
        ],
      },
      {
        type: "sort",
        title: "Whose feature is it?",
        intro: "Match each ad feature to the platform that offers it.",
        buckets: [
          { id: "tiktok", name: "TikTok", desc: "For Business" },
          { id: "meta", name: "Meta", desc: "Ads Manager" },
          { id: "linkedin", name: "LinkedIn", desc: "Campaign Manager" },
          { id: "youtube", name: "YouTube", desc: "Google Ads" },
          { id: "x", name: "X", desc: "X Ads" },
        ],
        items: [
          { label: "Symphony", bucket: "tiktok" },
          { label: "Spark Ads", bucket: "tiktok" },
          { label: "GMV Max", bucket: "tiktok" },
          { label: "Advantage+ Creative", bucket: "meta" },
          { label: "Business Agent", bucket: "meta" },
          { label: "Lead Gen Forms", bucket: "linkedin" },
          { label: "Thought Leader Ads", bucket: "linkedin" },
          { label: "Peak Points", bucket: "youtube" },
          { label: "Demand Gen", bucket: "youtube" },
          { label: "Grok in Ads Manager", bucket: "x" },
        ],
      },
      {
        type: "quiz",
        title: "Organic or paid?",
        intro: "Quick check on organic vs paid social.",
        questions: [
          {
            q: "Employees sharing company updates in their own networks is…",
            options: ["Paid", "Organic (employee advocacy)"],
            answer: 1,
            why: "No budget involved — it's organic reach through people.",
          },
          {
            q: "Boosting a creator's TikTok video with Spark Ads is…",
            options: ["Paid", "Organic"],
            answer: 0,
            why: "Spark Ads put budget behind an organic post — it becomes paid media.",
          },
          {
            q: "What happens to a paid campaign's results when you stop funding it?",
            options: ["They keep growing", "They stop", "They double"],
            answer: 1,
            why: "Paid ad campaigns typically only deliver while you keep funding them.",
          },
          {
            q: "On YouTube skippable in-stream ads, when do you pay?",
            options: ["On every impression", "On a 30-second view or a click", "Only on a purchase"],
            answer: 1,
            why: "Users can skip after 5 s; the advertiser pays on a 30-s view (or full ad if shorter) or a click.",
          },
        ],
      },
    ],
  },

  {
    id: "launchlab",
    status: "done",
    guest: true,
    short: "Guest · LaunchLab",
    number: "Guest session",
    date: "9 Oct 2026",
    title: "LaunchLab: Vibe Coding with Claude, GitHub & Vercel",
    speakers: [
      { name: "Yibo", role: "LaunchLab" },
      { name: "Nirvan", role: "LaunchLab" },
      { name: "Rishabh", role: "LaunchLab" },
    ],
    lead:
      "How to go from an idea to a live website without writing code by hand: design the front end with Claude Design, build it with Claude Code, store it on GitHub and deploy it with Vercel. This site is the result of that session.",
    stats: [
      { value: "3", label: "steps: Design → Build → Deploy" },
      { value: "3", label: "core files: HTML, CSS, JS" },
      { value: "1", label: "push to GitHub = 1 Vercel redeploy" },
    ],
    takeaways: [
      {
        title: "The whole workflow",
        points: [
          "Design: Claude Design builds the visual shell — just describe it.",
          "Build: “Handoff to Claude Code…” (Share menu) turns the design into a real site.",
          "Deploy: localhost, tiiny.host, or GitHub + Vercel for a live public link.",
        ],
      },
      {
        title: "Prompting is the skill",
        points: [
          "Bad: “Create a website for my course.”",
          "Good: give a role, a goal, the target audience, the pages, the design style, key features and the output you expect.",
          "Ask for something easy to expand later (like adding one tab per session).",
        ],
      },
      {
        title: "GitHub vocabulary",
        points: [
          "Repository: where files and their history live. Fork: your copy of someone else's repo. Clone: copy a repo to your computer.",
          "Commit: a saved snapshot (local only). Push: send commits to GitHub.",
          "Pull request: propose changes for review. Merge: combine them into main.",
        ],
      },
      {
        title: "Vercel & beyond",
        points: [
          "GitHub stores the code; Vercel turns it into a website and redeploys on every push.",
          "Every pull request gets its own preview link.",
          "A static site forgets everyone and only knows its own files. Logins and saved data need a backend like Supabase.",
          "Logging in is just an API call: sign up adds a row, log in hands back a token, log out throws it away.",
        ],
      },
    ],
    reflection:
      "Biggest surprise: the technical part is now the easy part. The real work is the brief — being precise about audience, structure and style — which is exactly what marketers already do when they brief an agency.",
    games: [
      {
        type: "order",
        title: "Ship it! Put the workflow in order",
        intro: "Use the arrows to put the steps from idea to live website in the right order.",
        steps: [
          "Describe the look of the site in Claude Design",
          "Use “Handoff to Claude Code…” from the Share menu",
          "Create a new public repository on github.com",
          "Ask Claude Code to commit everything and push to the repo",
          "Sign in to Vercel with GitHub and import the repo",
          "Click Deploy and get a live public link",
          "Push a change — Vercel redeploys automatically",
        ],
      },
      {
        type: "quiz",
        title: "Which file do I open?",
        intro: "The quiz the LaunchLab team asked the class — plus a few Git questions.",
        questions: [
          {
            q: "You want to change the text on your main button. Which file?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 0,
            why: "index.html holds the words and structure people read.",
          },
          {
            q: "You want to make that button orange. Which file?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 1,
            why: "styles.css controls colours, fonts, spacing and mobile layout.",
          },
          {
            q: "You want the button to do something when clicked. Which file?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 2,
            why: "script.js is the behaviour: clicks, typing, submits.",
          },
          {
            q: "You saved a commit. Is it on GitHub yet?",
            options: ["Yes, automatically", "No — you still need to push"],
            answer: 1,
            why: "A commit is a local snapshot; push sends it up to GitHub.",
          },
          {
            q: "You're in a team and want teammates to review your changes first. You open a…",
            options: ["Fork", "Clone", "Pull request", "Push"],
            answer: 2,
            why: "A pull request proposes changes for review before they're merged.",
          },
          {
            q: "Your Wordle clone forgets every player when the tab closes. What do you need?",
            options: ["More CSS", "A backend / database such as Supabase", "A second index.html", "A faster laptop"],
            answer: 1,
            why: "Static sites only know their own files; user data needs a backend.",
          },
          {
            q: "What is a login token?",
            options: [
              "Your password, stored in the browser",
              "A temporary “this is James” sticker sent with each request",
              "A GitHub branch",
            ],
            answer: 1,
            why: "The token proves who you are without re-sending your password, and it expires on its own.",
          },
        ],
      },
    ],
  },

  {
    id: "session-3",
    status: "done",
    guest: false,
    short: "S3 · Media buying & objectives",
    number: "Session 3",
    date: "23 Oct 2026",
    title: "Media Buying, Media Agencies & Campaign Objectives",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer" }],
    lead:
      "Why organic reach alone is not enough, what media agencies still do when platforms automate the buy, how to pick the right Meta campaign objective, and the brief for our final omni-channel group project.",
    stats: [
      { value: "US$338.75B", label: "social media ad spend worldwide in 2026 (Statista)" },
      { value: "3–5%", label: "of Instagram followers see an organic post (~1% on Facebook)" },
      { value: "US$588M", label: "social ad spend in Singapore in 2025 (+15.2%)" },
      { value: "6", label: "Meta campaign objectives, from Awareness to Sales" },
    ],
    takeaways: [
      {
        title: "Organic vs paid: you need both",
        points: [
          "Organic = unpaid posts, stories, UGC and employee advocacy. It builds the relationship and the brand voice, but reaches only a small share of followers.",
          "Paid = “renting premium ad space”: boosted posts, targeted campaigns, creator partnership ads (Spark Ads, Meta partnership ads) and AI-automated campaigns (Advantage+, Smart+, Performance Max).",
          "Paid only works while you keep paying, can feel less authentic, and AI automation can be a black box: the platform decides where the money goes, so you need your own measurement.",
          "The winning agency strategy combines paid reach with organic engagement.",
        ],
      },
      {
        title: "AI + human media buyers",
        points: [
          "AI can now build, buy and optimise whole campaigns, but it lacks context, strategy and cultural nuance.",
          "Bad data = bad recommendations. Platform AI optimises for the platform's own metrics; humans check what really drove incremental sales.",
          "Creativity and consumer psychology (stories, emotional triggers, reacting to real-world events) stay human.",
          "Best formula: AI for efficiency + human expertise for judgement and constant optimisation.",
        ],
      },
      {
        title: "Media agencies in 2026",
        points: [
          "Core jobs: strategy & planning, ad buying & bidding, optimisation & tracking, creative execution.",
          "Why brands still use them: expertise, better pricing and premium inventory, their own data and AI tools, and time saved.",
          "Big changes: Omnicom completed its IPG acquisition (Nov 2025, ~US$26B revenue); GroupM became WPP Media (May 2025); agencies run their own AI platforms (WPP Open, Publicis Marcel, Omnicom Omni).",
          "As Meta, Google and TikTok automate the buy, agencies move to strategy, data, creative and measurement. Even ChatGPT Ads in SEA are sold through the big agency groups.",
        ],
      },
      {
        title: "Choosing the right Meta objective",
        points: [
          "The objective decides how Meta's algorithm optimises delivery, who sees the ad and how performance is measured.",
          "Top of funnel: Awareness (brand awareness, reach). Middle: Traffic, Engagement, Leads. Bottom: App promotion, Sales.",
          "Choose by funnel stage, business goal, and ad format & budget, then test: multiple creatives and audiences, CTR, CPA, ROAS, A/B tests on the CTA.",
          "Common mistakes: wrong objective, no continuous optimisation, no custom or lookalike audiences, no clear CTA.",
        ],
      },
      {
        title: "Final project: the omni-channel campaign",
        points: [
          "Create a digital campaign for a hypothetical new product of a real brand (e.g. Dyson launches speakers).",
          "At least 2 platforms + at least 1 AI component, with the human decisions around it explained (research, creative, buying, GEO check, measurement or disclosure).",
          "Include: SMART objective, personas, content types, messaging, KPIs per funnel stage, a US$100,000 budget split (keep 10–15% for test-and-learn) and a 3-month timeline.",
          "20-minute group pitch + 5 minutes Q&A in December; 50% of the grade.",
        ],
      },
    ],
    reflection:
      "The idea I keep coming back to is that the objective is not a box to tick in Ads Manager: it tells the algorithm what to look for. Pick the wrong one and the AI will optimise very efficiently for the wrong result. That is also why agencies are not disappearing: when the platform does the buying, the value moves to choosing the goal, checking the data and proving what actually worked.",
    games: [
      {
        type: "sort",
        title: "Pick the Meta objective",
        intro: "Examples from the Session 3 slides. Tap a situation, then tap the campaign objective that fits it best.",
        buckets: [
          { id: "aw", name: "Awareness", desc: "Top of funnel" },
          { id: "tr", name: "Traffic", desc: "Send people somewhere" },
          { id: "en", name: "Engagement", desc: "Interactions" },
          { id: "le", name: "Leads", desc: "Collect contact info" },
          { id: "ap", name: "App promotion", desc: "Installs & app actions" },
          { id: "sa", name: "Sales", desc: "Purchases" },
        ],
        items: [
          { label: "Graff keeps a new jewellery collection top-of-mind with high-value audiences", bucket: "aw" },
          { label: "Oppo wants maximum visibility before its launch event", bucket: "aw" },
          { label: "Club21 drives shoppers to its website during a sale", bucket: "tr" },
          { label: "Only count people who actually load the landing page", bucket: "tr" },
          { label: "A wellness influencer wants more shares on a workout video", bucket: "en" },
          { label: "Boost RSVPs for an event", bucket: "en" },
          { label: "Elemis collects enquiries with an instant form", bucket: "le" },
          { label: "An app like Strip attracts new users and downloads", bucket: "ap" },
          { label: "A multi-brand store shows a private catalogue sale to past customers", bucket: "sa" },
          { label: "Drive foot traffic to a physical store", bucket: "sa" },
        ],
      },
      {
        type: "quiz",
        title: "Paid, organic & agencies",
        intro: "Six questions on Session 3.",
        questions: [
          {
            q: "In 2026, roughly what share of Instagram followers see a brand's organic post?",
            options: ["About 25%", "About 10–15%", "About 3–5%", "Less than 0.1%"],
            answer: 2,
            why: "Organic reach is around 3–5% on Instagram and about 1% on Facebook, which is why paid media is needed to scale.",
          },
          {
            q: "What is the main risk of AI-automated campaigns like Advantage+ or Performance Max?",
            options: [
              "They cannot run video ads",
              "They are a black box, so you need your own measurement",
              "They only work for B2B brands",
              "They are always more expensive than manual campaigns",
            ],
            answer: 1,
            why: "The platform decides where the money goes and optimises for its own metrics, so you need independent proof of what worked.",
          },
          {
            q: "Which deal created the world's largest marketing holding company in November 2025?",
            options: ["WPP + Publicis", "Omnicom + IPG", "Dentsu + Havas", "Meta + Google"],
            answer: 1,
            why: "Omnicom completed its acquisition of IPG, reaching about US$26B in revenue.",
          },
          {
            q: "What is GroupM called since May 2025?",
            options: ["WPP Media", "Publicis Marcel", "Omnicom Omni", "Havas Converged"],
            answer: 0,
            why: "GroupM became WPP Media; its agencies now run on the WPP Open AI platform.",
          },
          {
            q: "A B2B software company wants qualified prospects to contact. Which objective fits best?",
            options: ["Awareness", "Engagement", "Leads", "App promotion"],
            answer: 2,
            why: "The slides use exactly this example: B2B software prioritises Leads, e-commerce prioritises Sales.",
          },
          {
            q: "In the final project, how much of the US$100,000 budget should be kept as a test-and-learn reserve?",
            options: ["0%", "10–15%", "30–40%", "50%"],
            answer: 1,
            why: "The brief asks for a 10–15% reserve to test and then move money to what performs.",
          },
        ],
      },
    ],
  },

  {
    id: "session-4",
    status: "done",
    guest: false,
    short: "S4 · Media teams & the brief",
    number: "Session 4",
    date: "30 Oct 2026",
    title: "Managing Media Campaigns: the Media Team, the Brief & AI Agents",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer" }],
    lead:
      "Who does what in a media team and how AI changes each role, why the brief is the most important document of a campaign, and a real agency proposal: M&C Saatchi's B2B campaign for WWF Singapore, down to the media plan.",
    stats: [
      { value: "5", label: "core roles: strategist, buyer, trader, analyst, manager" },
      { value: "+1,587%", label: "job posts asking for “AI agent” skills in 2025 (Randstad)" },
      { value: "94%", label: "of B2B buyers use AI chatbots in their buying journey (Forrester)" },
      { value: "15%", label: "media handling fee on top of media spend in the WWF plan" },
    ],
    takeaways: [
      {
        title: "The media team and how AI changes it",
        points: [
          "Strategist: chooses channels, budgets and tactics. Uses AI for research and scenarios but still owns the objective and the big idea.",
          "Buyer & trader: less manual bidding, more setting goals, budgets, data and guardrails for Advantage+, Performance Max, Smart+ and LinkedIn Accelerate.",
          "Analyst: moves from platform reports to incrementality tests and marketing-mix models (Google Meridian, Meta Robyn).",
          "Manager: runs timelines, budgets and stakeholders, and now adds AI governance (where AI may be used, disclosure, brand safety, data privacy).",
          "New roles: creative-automation specialists, data engineers and measurement leads.",
        ],
      },
      {
        title: "The brief is the most important document",
        points: [
          "It sets the objectives, budget, dates, target audience and business KPIs, so the brand, media buyers, planners and creatives all work towards the same goal.",
          "If the brief is unclear, or the agency spots an opportunity outside it, answer with a reverse brief to confirm objectives with the client.",
          "In the AI era, add: available first-party data and conversion signals (Pixel, Conversions API, CRM), how much creative the AI needs to test, the measurement plan, and AI rules (approval, disclosure, Singapore's PDPA).",
          "New touchpoints to brief for: ChatGPT Ads (Singapore since Sep 2026) and ads in Google AI Overviews (Singapore since Dec 2025).",
          "Use AI to stress-test the brief for gaps and risks, but AI drafts, humans decide.",
        ],
      },
      {
        title: "Case: WWF Singapore × M&C Saatchi",
        points: [
          "Brief: promote “Together Possible @ Work”, WWF's employee-engagement and workplace-giving programmes, to companies in Singapore.",
          "Audience: 30–50-year-old decision makers (C-level, HR directors) looking for ways to raise productivity and wellbeing.",
          "Insights: employees choose purpose and wellbeing over money, while companies still treat CSR and team building as extras.",
          "Direction “Together we lead with purpose”, creative line “Purpose is ours to create”, with brand-led, product-led and consumer-led messaging pillars.",
          "Organic posts document real workshops and impact (e.g. 250 solar lights built in 2 hours); sponsored posts use a provocative contrast, lead-gen forms and LinkedIn conversation ads.",
        ],
      },
      {
        title: "Reading a media plan",
        points: [
          "12 weeks on Meta, LinkedIn and Google Search: US$22,217 of media, US$25,550 with the 15% handling fee.",
          "Planned costs: US$0.90 per Meta click, US$10 per Meta lead, US$60 per LinkedIn lead, US$50 per LinkedIn conversation, US$8 per Google search lead.",
          "Meta leads are cheaper but often less qualified than LinkedIn leads, so the plan tests US$3k on each, then shifts the rest to the better performer.",
          "B2B in 2026: about 13 internal stakeholders and 9 external influencers per purchase, procurement decides in 53% of cases, and buyers still double-check AI answers with people.",
        ],
      },
    ],
    reflection:
      "The WWF media plan was the most useful part for me, because it shows that a plan is a set of assumptions to test, not a final answer. The cheapest lead is not always the best lead, so the agency builds the A/B test into the budget. For our group project, I want to write the brief first, ask an AI to find its gaps, and decide ourselves what to change.",
    games: [
      {
        type: "sort",
        title: "Who does it?",
        intro: "Tap a task, then tap the media-team role it belongs to.",
        buckets: [
          { id: "st", name: "Strategist", desc: "Plan & big idea" },
          { id: "bu", name: "Buyer", desc: "Negotiates & buys" },
          { id: "tr", name: "Trader", desc: "Programmatic, real time" },
          { id: "an", name: "Analyst", desc: "Performance & proof" },
          { id: "ma", name: "Manager", desc: "Execution & governance" },
        ],
        items: [
          { label: "Decides the best channels and budget split", bucket: "st" },
          { label: "Owns the big idea, using AI only for research", bucket: "st" },
          { label: "Negotiates and purchases ad placements", bucket: "bu" },
          { label: "Optimises programmatic bids and placements in real time", bucket: "tr" },
          { label: "Tracks performance and recommends optimisations", bucket: "an" },
          { label: "Runs incrementality tests and marketing-mix models", bucket: "an" },
          { label: "Keeps timelines, budgets and deliverables on track", bucket: "ma" },
          { label: "Sets the AI rules: disclosure, brand safety, data privacy", bucket: "ma" },
        ],
      },
      {
        type: "quiz",
        title: "The brief & the WWF case",
        intro: "Six questions on Session 4.",
        questions: [
          {
            q: "The client's brief is unclear. What should the agency do?",
            options: ["Start buying media anyway", "Send a reverse brief", "Let the platform AI decide", "Double the budget"],
            answer: 1,
            why: "A reverse brief confirms objectives, requirements and alignment with the client before work starts.",
          },
          {
            q: "In the WWF media plan, which channel had the lowest planned cost per lead?",
            options: ["Meta lead form (US$10)", "LinkedIn lead form (US$60)", "Google Search (US$8)", "LinkedIn conversation ad (US$50)"],
            answer: 2,
            why: "Google Search was planned at US$8 per lead, against US$10 on Meta and US$60 on LinkedIn.",
          },
          {
            q: "Why didn't the agency put the whole lead budget on Meta, which is cheaper than LinkedIn?",
            options: [
              "Meta does not allow lead forms",
              "Meta leads can be less qualified, so it A/B tests both first",
              "LinkedIn gives free impressions",
              "The client banned Meta",
            ],
            answer: 1,
            why: "US$3k goes to each platform first; the remaining budget moves to whichever gives better leads.",
          },
          {
            q: "What was the creative line of the WWF campaign?",
            options: ["Together Possible", "Purpose is ours to create", "Change the world at work", "Give more, live more"],
            answer: 1,
            why: "“Purpose is ours to create”, under the direction “Together we lead with purpose”.",
          },
          {
            q: "Which of these belongs in a brief written for the AI era?",
            options: [
              "Only the creative mood board",
              "First-party data and conversion signals, plus a measurement plan",
              "The agency's office address",
              "A list of banned colours",
            ],
            answer: 1,
            why: "AI buying tools need good data signals, and the team needs a plan to prove real impact.",
          },
          {
            q: "What share of B2B buyers use AI chatbots during their buying journey (Forrester, 2026)?",
            options: ["14%", "43%", "71%", "94%"],
            answer: 3,
            why: "94%: generative AI search is now where B2B research starts, so brands must be findable in AI answers.",
          },
        ],
      },
    ],
  },

  {
    id: "guest-yp",
    status: "done",
    guest: true,
    short: "Guest · Yellow Pages",
    number: "Guest session",
    date: "30 Oct 2026",
    title: "Building an AI Marketing Team: a Lite Agentic Workflow with Claude",
    speakers: [
      { name: "Nick Goh", role: "CEO, INSPIRO Consulting · CMO, Yellow Pages Singapore · Marketing Lead, YP Academy" },
    ],
    lead:
      "Nick Goh showed how he built a small “AI marketing team” of Claude agents that takes a fictional Louis Vuitton bag launch, “Terra”, from an email brief all the way to scored Instagram creatives, and why building an AI team is a people problem, not a tool problem.",
    stats: [
      { value: "~8%", label: "of CMOs run campaigns with connected AI agents, while 96% say they transform with AI (BCG)" },
      { value: "15.3%", label: "of marketing budgets go to AI, but only 30% have the skills to scale it (Gartner)" },
      { value: "86% vs 37%", label: "Singapore workers using AI at work vs trained in the past year" },
      { value: "67%", label: "of AI impact comes from culture, managers and talent practices" },
    ],
    takeaways: [
      {
        title: "A people problem, not a tool problem",
        points: [
          "He opened with industry headlines: companies cutting jobs as investment shifts to AI, and WPP folding Ogilvy, VML and AKQA into a single creative brand.",
          "Most marketers still use GenAI as a task helper; the gap is training and processes, not access to tools.",
          "Culture, managers and talent practices explain 67% of the impact people get from AI; individual skills only 32%.",
        ],
      },
      {
        title: "Six agents in two teams",
        points: [
          "Planning team: Brief Writer (drafts the brief from the project context: goal, audience, budget, timing), Brief Validator (critiques it in a fresh chat and gives a verdict + top fixes), Strategist (turns the validated brief into a Big Idea one-pager).",
          "Production team: Designer / Art Director (key visuals through connectors such as Higgsfield), Copywriter (messaging hierarchy, adapted per channel), Reviewer (checks brand voice and sign-off).",
          "Each agent is a Claude skill inside one project (“LVMH AI Marketing Team”) that shares a knowledge base.",
          "An email trigger: a scheduled task checks Gmail every day for a “Marketing Brief” email and drafts the brief automatically.",
        ],
      },
      {
        title: "The handoff chain, with a human in the middle",
        points: [
          "1 Brief Writer → 2 Brief Validator (new chat, fresh eyes) → 3 Strategist → 4 You approve and save to the knowledge base → 5 Designer + Copywriter → 6 Reviewer.",
          "Demo: brief → revised brief → research & strategy foundation → messaging hierarchy (Big Idea: “Nothing to explain.”) → key-visual concepts → images in Higgsfield → Instagram story and post.",
          "The human step is the approval: nothing moves to production until a person signs off the strategy.",
        ],
      },
      {
        title: "The Creative Score: polished ≠ good",
        points: [
          "A “Creative Review Scorer” skill grades the work the way BBH, Ogilvy and McCann would, against the brief and the research.",
          "The Instagram story scored 5.7/10 and the feed post 4.3/10: a generic luxury desert scene, a bag that didn't match the Terra product, and placeholders left in the caption.",
          "A new close-up of a hand on the bag's clasp scored higher (6.7/10): craft is visible, no claim or caption needed.",
          "Lesson: AI makes work look finished fast, but the judgement on what is distinctive stays human, and an honest reviewer agent helps.",
        ],
      },
      {
        title: "How to build the team (Session 4 slides)",
        points: [
          "Hub + spokes: governance, data and risk in a central hub; AI skills embedded in every marketing team. 75% of CMOs are moving to small pods built around goals or customer segments, not channels.",
          "New roles: AI product owner, AI governance owner, GEO/AEO specialist, marketing science; everyone becomes an “agent boss” who builds, delegates to and reviews agents.",
          "Most-needed skills: checking AI output (50%) and critical thinking (46%).",
          "6-step roadmap: map the work → group it into agent jobs → redesign the workflow (don't bolt AI on) → start small and roll out in waves → upskill and govern → measure from day one.",
        ],
      },
    ],
    reflection:
      "This session felt very close to how I built this site. The idea I will reuse is the Brief Validator working in a fresh chat: an agent that checks its own work misses things, while a separate reviewer with fresh eyes catches the gaps. The low creative scores were the most honest part of the demo: the visuals looked expensive but were generic, which shows that AI speeds up production while the human still decides what is good enough. For our group project, we could copy the chain brief → validator → strategist, with the team approving each handoff.",
    games: [
      {
        type: "order",
        title: "Rebuild the handoff chain",
        intro: "Put the six steps of Nick Goh's AI marketing team in the right order.",
        steps: [
          "Brief Writer drafts the brief from the project context",
          "Brief Validator critiques it in a new chat, with fresh eyes",
          "Strategist turns the validated brief into the Big Idea",
          "You approve it and save it to the knowledge base",
          "Designer + Copywriter create the key visuals and channel messaging",
          "Reviewer checks the work against the brand voice and the brief",
        ],
      },
      {
        type: "quiz",
        title: "Building an AI marketing team",
        intro: "Six questions on the guest session.",
        questions: [
          {
            q: "Why does the Brief Validator work in a new chat?",
            options: [
              "To save money on tokens",
              "So it is not biased by the writer's context and sees the brief with fresh eyes",
              "Because skills cannot share a chat",
              "To hide the brief from the client",
            ],
            answer: 1,
            why: "A separate reviewer catches gaps that the agent that wrote the brief would miss.",
          },
          {
            q: "What explains most of the impact people get from AI?",
            options: ["The choice of AI model", "Individual prompting skills", "Culture, managers and talent practices", "The size of the AI budget"],
            answer: 2,
            why: "67% comes from culture, managers and talent practices, against 32% from individual skills.",
          },
          {
            q: "Roughly what share of CMOs run campaigns with connected AI agents?",
            options: ["About 8%", "About 30%", "About 60%", "About 96%"],
            answer: 0,
            why: "96% say they are transforming with AI, but only about 8% run campaigns with connected agents.",
          },
          {
            q: "Why did the Instagram feed post score only 4.3/10?",
            options: [
              "The image was low resolution",
              "It was generic, the bag didn't match the product and placeholders were left",
              "It was too long",
              "It had no hashtags",
            ],
            answer: 1,
            why: "Polished but generic: a luxury-in-the-desert image that could sell any bag, with unfinished caption details.",
          },
          {
            q: "Where does the human sit in the handoff chain?",
            options: [
              "Nowhere, it is fully automated",
              "Only at the very end",
              "In the middle: approving the strategy before production starts",
              "Only writing the first email",
            ],
            answer: 2,
            why: "Step 4: you approve and save to the knowledge base before the production team starts.",
          },
          {
            q: "Which skill tops the list for marketers working with AI?",
            options: ["Coding", "Checking AI output", "Video editing", "Public speaking"],
            answer: 1,
            why: "Checking AI output (50%) comes first, followed by critical thinking (46%).",
          },
        ],
      },
    ],
  },

  {
    id: "session-5",
    status: "done",
    guest: true,
    short: "S5 · Audiences & LinkedIn",
    number: "Session 5",
    date: "13 Nov 2026",
    title: "Audience Insights, Investment Principles & LinkedIn in the Era of LLMs",
    speakers: [
      { name: "Madina Kalyayeva", role: "Lecturer" },
      { name: "Cindy Leong", role: "Head of Scaled Agency Growth, APAC · LinkedIn Marketing Solutions" },
    ],
    lead:
      "How a media planner goes from the brief to the plan: understanding the audience (insights vs size), the free and paid tools to do it, what AI changes in research and audience sizing, and the principles behind investment decisions. Then LinkedIn's Cindy Leong on “Connect & Influence”: B2B audiences, brand building and how to be cited in AI answers.",
    stats: [
      { value: "1.3B+", label: "LinkedIn members worldwide: 427M+ in APAC, 5.5M in Singapore" },
      { value: "300 / 50k+", label: "LinkedIn audience: minimum to serve / recommended size" },
      { value: "30 → 3 days", label: "Aveeno's strategy brief with synthetic audiences" },
      { value: "10–20%", label: "max share of synthetic respondents in a sample" },
    ],
    takeaways: [
      {
        title: "From brief to media plan",
        points: [
          "Campaign lifecycle: brief clarified with marketing → content and media teams research in parallel → align on an upfront strategy → content strategy and media strategy → content produced and media plan built → campaign goes live.",
          "Media strategy = the high-level HOW, WHERE and WHEN to reach the right audience. Media plan = the tactical execution: specific channels, budget split and timing.",
          "Stages of media planning: business context → audience insights → channel decisioning → investment decisioning → measurement plan → media plan.",
          "Planners face a changing landscape, budget limits, stakeholder priorities, finding the audience, platform fragmentation and attribution. Planning is also about giving stakeholders confidence through educated decisions.",
        ],
      },
      {
        title: "Audience insights vs audience size",
        points: [
          "Insights are qualitative (who they are, what they do): research tools like GWI, Nielsen, Semrush, Meltwater, plus site analytics (GA4, Adobe Analytics).",
          "Size is quantitative (how many you can reach): taken from the platforms where you buy (Meta, DV360, TikTok, LinkedIn, Google Keyword Planner).",
          "Good audience understanding minimises media wastage: ads shown to people outside the target, which lowers results and ROI.",
          "No budget for paid tools? Google Trends, Think with Google, TikTok Creative Center, Meta Foresight (ex-Facebook IQ), Reddit and LLMs. Ask: online behaviours, channels, how they research, what drives purchase, content, interests, attitudes to brands, similar case studies.",
        ],
      },
      {
        title: "AI in audience research and sizing",
        points: [
          "Deep research agents (ChatGPT, Gemini, Perplexity) draft an audience brief in minutes, but always check their sources. GWI Spark, Meltwater Mira and Nielsen Ad Intel AI add AI inside the tools.",
          "Synthetic audiences (Simile, Aaru, Evidenza) answer surveys in hours, but Pew found AI twins flattened opinions (98% vs 42% on one question) and Strat7 found willingness-to-pay 16% too high.",
          "Rule: use AI to explore and form hypotheses, then validate with real data; cap synthetic respondents at 10–20% of a sample.",
          "With Meta Advantage+, age and interests are only suggestions, so the estimate is the broad reachable pool. TikTok counts accounts that saw ads in 30 days, not people. So what: size the market with research tools, the reachable audience with platforms, and let the AI find people inside it.",
        ],
      },
      {
        title: "Audience mining, step by step",
        points: [
          "1 Identify the target audience (from the client or a reverse brief) → 2 define it in market insight tools → 3 identify key behaviours and insights → 4 define it on the media buying platforms → 5 identify audience sizes and the budget needed.",
          "Example with free tools: use an LLM to synthesise third-party research, check the platform's ad tool for addressable size, then look at real conversations (e.g. makeup tutorials, “natural looks”) to find messaging points.",
        ],
      },
      {
        title: "Media investment principles",
        points: [
          "Four principles for any objective: annual ROI & sustained profitability, customer quality, design to learn, long-term incrementality.",
          "ROI = (profit − ad spend) / ad spend, tracked across 12 months, not only per campaign.",
          "Customer quality: acquiring a customer is an investment. A low CAC means little if the customer only buys on discount or switches brands.",
          "Four customer types by satisfaction × profitability: Star customers, Free riders, Vulnerable customers, Lost causes. Class case: which Sephora shopper to prioritise?",
        ],
      },
      {
        title: "Guest: LinkedIn, the ecosystem & B2B audiences",
        points: [
          "Cindy Leong (Head of Scaled Agency Growth, APAC) presented “Connect & Influence through LinkedIn”. Vision: create economic opportunity for every member of the global workforce. 1.3B+ members, 71M companies, 14M jobs, 5M+ updates a minute; 3 new members every second.",
          "From “the job site” (pre-2017) to “the feed” (pre-2022) to “the ecosystem” today: creator content, video, live news and executive thought leadership. Four uses: hire, market, learn, sell.",
          "Authority and trust: 130M+ decision-makers, 14M+ C-suite execs, 100M verified profiles, brand safety >99%. First-party targeting by job title, seniority, function, skills, company and industry, plus custom segments via a LinkedIn rep (e.g. HNW, ex-pats, career changers).",
          "B2B is complex: a 10.1-month journey, buying groups of ~6 (SMB) to 20+ (enterprise), 95% of buyers not in market today, and 92% buy from their “Day One” list of ~3 brands.",
          "Four rules: indecision is the enemy (40–60% of deals lost to it), sell buyability not capability (can I defend this decision?), reach the hidden buyers (20x more likely to be bought when the whole group knows you), let customers sell for you (peer success and recommendations beat price).",
          "72% of B2B buyers are Millennials or Gen Z, so ungated content, video and easy comparison matter. LinkedIn also works for high-consideration B2C: 85% of HNW & UHNW investors are senior decision-makers.",
        ],
      },
      {
        title: "Guest: LinkedIn, brand visibility in AI answers",
        points: [
          "83% of AI-assisted searches end without a click and 94% of buying groups use LLMs before talking to sales. LLMs shape what buyers see first; LinkedIn shapes what LLMs trust: it is the #2 most cited domain across AI search, #1 for AI & data and marketing questions.",
          "AI cites experience, expertise, authority and trust. 75% of LinkedIn citations come from individual creators, 25% from company pages; long-form articles earn 6.5x more citations than posts.",
          "Citable content is structured and decision-oriented: 92% use clear headings, 67% include hard data; “best X” lists, comparisons and “how to choose” guides work best. 72% of cited content is original and 48% is less than 3 months old.",
          "You don't need virality: 35% of citations come from members with under 10K followers. Best practices: articles of 800–1,200 words, posts of 200–300 words, post 2–3x a week, activate voices with 3K+ followers, aim for 10+ comments, native video with text and real voices.",
          "Paid doesn't buy citations, it powers the loop: amplification → engagement → LLM indexing → recommendation → more discovery. Formats: boosted organic posts, Thought Leader Ads, boosted video, newsletter and article ads.",
          "Ad formats: single image, video, carousel, Thought Leader Ads, Conversation and Message Ads (Sponsored Messaging), Connected TV and Event Ads. Learn more with the free LinkedIn Marketing Academy courses and certifications.",
        ],
      },
    ],
    reflection:
      "The idea I take away is the difference between the market and the reachable audience. Research tools tell me who the customer is; the platform tells me how many I can reach; and with Advantage+ or Smart+ the algorithm decides who inside that pool actually sees the ad. The Sephora discussion also changed how I see a “good” customer: the cheapest one to acquire is not the best one if she only buys on promotion. For our group project, I want to use AI to build audience hypotheses quickly, but check them against real platform data before putting budget behind them.",
    games: [
      {
        type: "order",
        title: "The stages of media planning",
        intro: "Put the six stages of media planning in the right order, from the brief to the plan.",
        steps: [
          "Business context",
          "Audience insights",
          "Channel decisioning",
          "Investment decisioning",
          "Measurement plan",
          "Media plan",
        ],
      },
      {
        type: "sort",
        title: "What kind of customer?",
        intro: "Customer quality = satisfaction × profitability. Tap a description, then tap the customer type.",
        buckets: [
          { id: "star", name: "Star customers", desc: "High value both ways" },
          { id: "free", name: "Free riders", desc: "Happy, not profitable" },
          { id: "vuln", name: "Vulnerable", desc: "Profitable, not happy" },
          { id: "lost", name: "Lost causes", desc: "Low value both ways" },
        ],
        items: [
          { label: "Receives high value from the brand and delivers high value to it", bucket: "star" },
          { label: "Shops several times a year at full price and is a loyalty member", bucket: "star" },
          { label: "Takes every offer, discount and promotion, but brings little profit", bucket: "free" },
          { label: "Loves free samples and birthday gifts, waits for a deal before buying", bucket: "free" },
          { label: "Highly valuable to the company but receives little value in return", bucket: "vuln" },
          { label: "Spends a lot but is unhappy and could switch to a competitor", bucket: "vuln" },
          { label: "Gets little value from the product and gives little profit back", bucket: "lost" },
          { label: "Bought once on a deep discount, never engaged again", bucket: "lost" },
        ],
      },
      {
        type: "sort",
        title: "Insight or size?",
        intro: "Does this tool mainly give you qualitative audience insights, or the size of the audience you can buy?",
        buckets: [
          { id: "ins", name: "Audience insights", desc: "Qualitative: who they are" },
          { id: "size", name: "Audience size", desc: "Quantitative: how many you can reach" },
        ],
        items: [
          { label: "GWI", bucket: "ins" },
          { label: "Nielsen", bucket: "ins" },
          { label: "Google Analytics 4", bucket: "ins" },
          { label: "Google Trends", bucket: "ins" },
          { label: "Reddit threads (r/SkincareAddiction)", bucket: "ins" },
          { label: "Meta Business Suite reach estimate", bucket: "size" },
          { label: "LinkedIn Campaign Manager forecasting", bucket: "size" },
          { label: "TikTok Ads Manager Audience Insights", bucket: "size" },
          { label: "Google Ads keyword forecast", bucket: "size" },
        ],
      },
      {
        type: "quiz",
        title: "Audiences, AI & investment",
        intro: "Eight questions on Session 5.",
        questions: [
          {
            q: "What is the difference between a media strategy and a media plan?",
            options: [
              "There is none",
              "Strategy = how, where and when to reach the audience; plan = specific channels, budget and timing",
              "Strategy = the budget; plan = the creative",
              "Strategy is for organic, plan is for paid",
            ],
            answer: 1,
            why: "The strategy is the high-level approach; the plan is its tactical execution.",
          },
          {
            q: "What is “media wastage”?",
            options: [
              "Ads that are never approved",
              "Unspent budget at the end of the year",
              "Media exposure beyond the desired audience",
              "Creative that is never used",
            ],
            answer: 2,
            why: "Reaching people outside the target lowers results and ROI, which is why audience understanding matters.",
          },
          {
            q: "Where is the best place to get the size of an addressable audience?",
            options: [
              "GWI or Nielsen",
              "The DSP or platform where the media will be bought",
              "A synthetic audience panel",
              "The client's annual report",
            ],
            answer: 1,
            why: "Research tools give insights; the buying platforms (Meta, DV360, TikTok, LinkedIn) give addressable sizes.",
          },
          {
            q: "On LinkedIn Campaign Manager, what audience size is recommended?",
            options: ["At least 300", "At least 5,000", "50,000 or more", "1 million or more"],
            answer: 2,
            why: "300 is the minimum to serve, but 50,000+ is recommended. Location must be set first.",
          },
          {
            q: "How should synthetic (AI) respondents be used in research?",
            options: [
              "Replace all real surveys",
              "Explore hypotheses fast, validate with real data, max 10–20% of a sample",
              "Only for B2B brands",
              "Never, they are banned",
            ],
            answer: 1,
            why: "Studies found AI twins flatten opinions and overestimate willingness-to-pay, so they complement real data.",
          },
          {
            q: "Which formula did the slides use for ROI?",
            options: [
              "Revenue / impressions",
              "(Profit − ad spend) / ad spend",
              "Clicks / ad spend",
              "Ad spend / profit",
            ],
            answer: 1,
            why: "Measured over the year, to balance short-term performance with sustained profitability.",
          },
          {
            q: "A Sephora shopper buys bestsellers at full price several times a year and is a loyalty member. Which type is she?",
            options: ["Free rider", "Lost cause", "Star customer", "Vulnerable customer"],
            answer: 2,
            why: "She gets high value from Sephora and delivers high value back: a star customer worth prioritising.",
          },
          {
            q: "Why does LinkedIn content carry weight in AI answers?",
            options: [
              "LinkedIn pays AI companies to cite it",
              "It comes from named professionals, structured company pages and fresh posts",
              "It has the most hashtags",
              "AI engines can only read LinkedIn",
            ],
            answer: 1,
            why: "Identifiable experts, consistent company information and current posts are the credibility signals generative engines look for.",
          },
        ],
      },
      {
        type: "quiz",
        title: "LinkedIn: Connect & Influence",
        intro: "Six questions on Cindy Leong's LinkedIn session.",
        questions: [
          {
            q: "What share of B2B buyers purchase from their “Day One” list of brands?",
            options: ["12%", "45%", "92%", "100%"],
            answer: 2,
            why: "Most buyers already have ~3 brands in mind before the journey starts, so being known early is decisive.",
          },
          {
            q: "Why are 40–60% of B2B deals lost?",
            options: ["To a cheaper competitor", "To indecision in the buying group", "To bad ad creative", "To slow websites"],
            answer: 1,
            why: "Fear of messing up beats fear of missing out: sell buyability (a decision people can defend), not just capability.",
          },
          {
            q: "Where do most LinkedIn citations in AI answers come from?",
            options: ["Company Pages", "Individual creators (about 75%)", "Job posts", "Paid ads"],
            answer: 1,
            why: "75% of LinkedIn citations come from individual creators, 25% from company pages: activate your people.",
          },
          {
            q: "Which LinkedIn format earns 6.5x more AI citations than standard posts?",
            options: ["Polls", "Long-form articles", "Stories", "Carousel ads"],
            answer: 1,
            why: "Long-form articles of 800–1,200 words, structured with headings, data and comparisons, get cited most.",
          },
          {
            q: "Do you need to go viral to be cited by AI?",
            options: [
              "Yes, only accounts with 100K+ followers are cited",
              "No: 35% of citations come from members with under 10K followers",
              "Only company pages are cited",
              "Only paid posts are cited",
            ],
            answer: 1,
            why: "Relevance, clarity and expertise matter more than reach alone.",
          },
          {
            q: "What does paid amplification do for AI visibility?",
            options: [
              "It buys citations directly",
              "Nothing at all",
              "It powers the loop: more engagement → LLM indexing → recommendation → discovery",
              "It removes organic posts",
            ],
            answer: 2,
            why: "Paid doesn't buy citations; formats like Thought Leader Ads and boosted organic feed the signals that earn them.",
          },
        ],
      },
    ],
  },

  {
    id: "session-6",
    status: "done",
    guest: true,
    short: "S6 · Budget & Cape.io",
    number: "Session 6",
    date: "20 Nov 2026",
    title: "Budget Allocation to Maximise Impact: Measurement, KPIs & Investment Frameworks",
    speakers: [
      { name: "Madina Kalyayeva", role: "Lecturer" },
      { name: "Vitaliy Nechaev", role: "Head of ASEAN · Cape.io" },
    ],
    lead:
      "How to split a media budget so it keeps learning: designing to learn, saturation and marginal returns, the measurement triangle (MMM, incrementality, attribution), KPI frameworks, campaign types and the 70/20/10 rule. Then Vitaliy Nechaev (Cape.io) on career lessons from Asia and scaling creative with automation.",
    stats: [
      { value: "22%", label: "of CEOs & CFOs say the CMO gave real clarity on marketing accountabilities" },
      { value: "70/20/10", label: "core / emerging / innovation budget split" },
      { value: "~6x", label: "how much Meta's own reporting under-credited awareness campaigns (Haus, 640 tests)" },
      { value: "US$5,000", label: "new minimum budget for a Google lift test (was ~US$100K)" },
    ],
    takeaways: [
      {
        title: "Design to learn, plan for saturation",
        points: [
          "The best media plans are hypothesis-driven experiments: which channel split, which message, which format for which audience?",
          "Long-term incrementality: look at the marginal cost, not only the average cost per customer. Each channel reaches only part of the audience, so past a saturation point extra spend brings diminishing returns.",
          "Balance the funnel: brand building (online video) grows the business long term, performance (paid search) grows sales short term. Don't judge everything on ROAS.",
          "The funnel meets the algorithm: Advantage+, PMax, Smart+ and Accelerate allocate within a stage every day; you still decide the split across stages, markets and objectives.",
        ],
      },
      {
        title: "Measurement: why it matters and how",
        points: [
          "The CFO gap: only 22% of CEOs/CFOs say their CMO gave real clarity, 69% would remove a CMO who misses promised results, and 76% of firms do no financial modelling of marketing.",
          "Two questions: what is the full impact of my investment (budget setting, for the CMO and CFO)? How can I best optimise it (channel and campaign tactics, for the marketing team)?",
          "The triangle: Marketing Mix Modelling for the big picture (Google Meridian, Meta Robyn, both free), incrementality tests to prove the ad caused the sale, attribution for fast in-platform optimisation (biased to last click).",
          "Platforms under-credit the top of the funnel (awareness ~6x, traffic ~2.4x in 640 tests). 45% of advertising's impact lifts other channels, and omnichannel plans deliver 32% higher ROI.",
        ],
      },
      {
        title: "KPIs that link media to business",
        points: [
          "KPI framework: funnel stage → business KPI → media KPI → optimisation metric. E.g. top of funnel: brand awareness → reach → CPM; bottom: sales uplift → purchase volume → CPA.",
          "Classic media KPIs: reach, viewable impressions, video views, impression share (top); landing page views, completed views, engagement, open volume (middle); conversion volume and ROAS (bottom).",
          "New in 2026: attention, incremental ROAS (revenue the ads caused), AI visibility / share of model, and predicted customer value.",
          "Media KPIs are proxies for business KPIs: pick a few that link to the objective, not every metric on the dashboard.",
        ],
      },
      {
        title: "Campaign types: always-on, pulse, brand",
        points: [
          "Always-on (BAU): steady engagement through the middle and bottom of the funnel. Pulse: time-limited bursts for trends, seasons and launches. Brand: identity, emotion and long-term loyalty.",
          "Algorithms like stability: Meta's learning phase needs ~50 optimisation events in 7 days and big edits restart it. So keep an always-on base and add pulses on top.",
          "Know the overspend rules: Google can spend up to 2x the daily budget on a day, Meta up to 75% more (capped weekly).",
          "Brand keeps working: brands that cut spend risked losing 15% of their business; brand messaging beat performance messaging 80% of the time.",
        ],
      },
      {
        title: "Investment frameworks",
        points: [
          "Logic-backed decisions rest on data, best practice, trend analysis and marketing tools (GWI, Nielsen).",
          "Pareto 80:20 is a good lens for campaign data, but for customers it is closer to 60:20: the top 20% of buyers bring ~59% of sales, so light buyers, reach and brand still matter.",
          "Directional insight when there is no history: market trends (Google Trends), competitor activity (Meta Ad Library, Google Ads Transparency Center) and comparable activity. Treat AI output as a hypothesis, then run a small, time-boxed test.",
          "70/20/10: 70% on proven core strategies, 20% on emerging opportunities, 10% on innovation where the goal is learning. Portfolio approach: diversify, assess risk, monitor, rebalance.",
          "Plan for the next dollar: marginal ROI shows what extra money will do. Channel A (ROI 4.0, mROI 1.2) vs B (ROI 2.5, mROI 2.8): the next S$10,000 goes to B, until mROIs are equal.",
        ],
      },
      {
        title: "Guest: Cape.io, career lessons from Asia",
        points: [
          "Vitaliy Nechaev, Head of ASEAN at Cape.io, on “What we're seeing in 2026 and what is coming in 2027”. He opened with his own story, from Microsoft and Xerox to building his network in Asia.",
          "Your network is the only asset that follows you from job to job: count the coffee meetings, dinners and flights (cf. Keith Ferrazzi's “Never Eat Alone”). His projection was US$1.0M, the real number US$11.5M.",
          "Market rules change every 10 years; “5 years = 5 jobs = 5x the salary”. To stay in Singapore, know the salary bar (about S$7,010–11,014 a month at 25 for Employment Pass points). When you are young, be in Asia.",
          "Go where competition is thin, not where the crowd already is. Starting a business takes time: first contact (Jun 2027) → purchase order of US$100,000 (Jan 2028) → invoice (Mar 2028) → cash in (Jun 2028).",
        ],
      },
      {
        title: "Guest: Cape.io, creative at scale",
        points: [
          "Great ideas need scale to succeed. Cape.io is one unified marketing platform: plan the campaign → create interactive templates in Cape's Creative Command Centre → hyper-personalise (geo-targeting, prices, available seats) → publish to Meta, TikTok, Google and X → monitor and A/B test (impressions, clicks, CTR, engagement).",
          "Results: −70% manual work in ad production through automation and +30% ad performance because teams spend their time on strategy, design and messaging instead of execution.",
          "Creative studio: build once, scale endlessly across every channel. Feed-powered creative connects live data (products, inventory, pricing, locations) so ads update automatically and stay on-brand.",
          "Creative versioning: tailor offers (deadlines, legal lines), refresh product details and prices, adapt brand themes, and localise languages and promotions so global campaigns feel local.",
          "Cape.io (formerly Peach) plugs into existing tools and delivers to 300+ broadcasters and 30+ CTV/OTT platforms. He ended with a live demo, a partner session with Chimera Creatives, and an offer: send him a one-slide ASEAN go-to-market vision for a Cape.io internship in 2027.",
        ],
      },
    ],
    reflection:
      "The marginal ROI example changed how I read a media report. A channel with a great average ROI can be the worst place for the next dollar if it is already saturated. It links to the idea that platforms grade their own homework: the AI optimises inside its walls, so a lift test or an MMM is what tells you where to move the money. For our project, I want to apply 70/20/10 to the US$100,000 budget and show one test with a hypothesis, a spend cap and a decision date.",
    games: [
      {
        type: "sort",
        title: "Which funnel stage?",
        intro: "The common media KPIs from the slides. Tap a KPI, then tap its stage of the funnel.",
        buckets: [
          { id: "top", name: "Top of funnel", desc: "Awareness" },
          { id: "mid", name: "Middle of funnel", desc: "Consideration" },
          { id: "bot", name: "Bottom of funnel", desc: "Conversion" },
        ],
        items: [
          { label: "Reach", bucket: "top" },
          { label: "Viewable impressions", bucket: "top" },
          { label: "Impression share", bucket: "top" },
          { label: "Landing page views", bucket: "mid" },
          { label: "Completed video views", bucket: "mid" },
          { label: "Engagement", bucket: "mid" },
          { label: "Conversion volume", bucket: "bot" },
          { label: "Return on ad spend (ROAS)", bucket: "bot" },
        ],
      },
      {
        type: "sort",
        title: "Always-on, pulse or brand?",
        intro: "Tap a description, then tap the campaign type it matches.",
        buckets: [
          { id: "bau", name: "Always-on (BAU)", desc: "Steady, mid & low funnel" },
          { id: "pulse", name: "Pulse", desc: "Time-limited bursts" },
          { id: "brand", name: "Brand", desc: "Identity & emotion" },
        ],
        items: [
          { label: "Consistently nurtures potential customers all year", bucket: "bau" },
          { label: "Keeps the platform AI learning with a stable budget", bucket: "bau" },
          { label: "Capitalises on a seasonal sale or a product launch", bucket: "pulse" },
          { label: "Uses Google campaign total budgets over a 3–90 day flight", bucket: "pulse" },
          { label: "Builds a strong emotional connection with the audience", bucket: "brand" },
          { label: "Differentiates the brand and reinforces its values", bucket: "brand" },
        ],
      },
      {
        type: "quiz",
        title: "Budget, measurement & mROI",
        intro: "Eight questions on Session 6.",
        questions: [
          {
            q: "In the 70/20/10 method, what is the 10% for?",
            options: ["Core strategies", "Emerging opportunities", "Innovation, where the goal is learning", "Agency fees"],
            answer: 2,
            why: "Results aren't guaranteed, but the insights can feed future strategies. The 20% tests promising options that may move to the 70%.",
          },
          {
            q: "Channel A: ROI 4.0, mROI 1.2. Channel B: ROI 2.5, mROI 2.8. Where should the next S$10,000 go?",
            options: ["Channel A, it has the best ROI", "Channel B, it has the best marginal ROI", "Split it 50/50", "Neither"],
            answer: 1,
            why: "Average ROI is history; mROI is what the next dollar will do. A is saturating. Shift budget until mROIs are roughly equal.",
          },
          {
            q: "When is directional insight the best approach?",
            options: [
              "When you have years of campaign data",
              "When there is no historical or definitive data to use",
              "Only for TV campaigns",
              "When the client refuses to share a budget",
            ],
            answer: 1,
            why: "Learn from the patterns of similar cases, competitors and trends, then test it.",
          },
          {
            q: "Which method answers “Did the ad actually cause the sale?”",
            options: ["Last-click attribution", "Incrementality (lift) tests", "Impression share", "Pareto analysis"],
            answer: 1,
            why: "Lift tests compare exposed and unexposed groups. Attribution is fast but biased to the last click and the platform's own ads.",
          },
          {
            q: "According to the 60/20 law, what share of sales do the heaviest 20% of buyers deliver?",
            options: ["About 80%", "About 59%", "About 20%", "About 95%"],
            answer: 1,
            why: "Closer to 60:20 than 80:20 for customers, so about half of sales come from light buyers: reach and brand still matter.",
          },
          {
            q: "Roughly how many optimisation events does Meta's learning phase need in 7 days?",
            options: ["5", "50", "500", "5,000"],
            answer: 1,
            why: "About 50, and big edits restart it. That's why an always-on base with pulses on top works better than switching campaigns on and off.",
          },
          {
            q: "In 640 independent tests, how did Meta's own reporting treat awareness campaigns?",
            options: ["Over-credited them ~6x", "Measured them perfectly", "Under-credited them ~6x", "Ignored them"],
            answer: 2,
            why: "Judge upper funnel with lift tests, not platform ROAS.",
          },
          {
            q: "What does Cape.io do?",
            options: [
              "Sells TV airtime it owns",
              "Automates, checks and delivers ads between creative teams and media platforms",
              "Runs a social network for advertisers",
              "Replaces Figma and Adobe",
            ],
            answer: 1,
            why: "An independent automation layer: creative automation, validation and delivery to broadcasters and CTV, with no media inventory of its own.",
          },
        ],
      },
      {
        type: "quiz",
        title: "Vitaliy's lessons & Cape.io",
        intro: "Five questions on the Cape.io session.",
        questions: [
          {
            q: "According to Vitaliy, what is the only asset that follows you from job to job?",
            options: ["Your title", "Your network", "Your salary", "Your laptop"],
            answer: 1,
            why: "Coffee meetings, dinners and flights build the network that keeps paying off across jobs.",
          },
          {
            q: "Where should you go, according to his advice?",
            options: [
              "Where the crowd already is",
              "Where competition is thin",
              "Wherever salaries are highest today",
              "Only to head offices in Europe",
            ],
            answer: 1,
            why: "Go where competition is thin, not where the crowd already is, and when you are young, be in Asia.",
          },
          {
            q: "In his business example, how long from first contact to cash in?",
            options: ["One week", "One month", "About one year", "Five years"],
            answer: 2,
            why: "First contact Jun 2027 → PO Jan 2028 → invoice Mar 2028 → +US$100,000 in Jun 2028.",
          },
          {
            q: "What results does Cape.io claim from automating ad production?",
            options: ["−70% manual work, +30% ad performance", "+70% media cost", "−30% reach", "No change"],
            answer: 0,
            why: "Less repetitive production work frees time for strategy, design and messaging, which improves creative quality.",
          },
          {
            q: "What is “feed-powered creative”?",
            options: [
              "Ads only shown in the news feed",
              "Creative connected to live data (products, stock, prices, locations) that updates automatically",
              "Buying media through RSS",
              "Posting the same ad everywhere",
            ],
            answer: 1,
            why: "Live data keeps every variation current and relevant at scale while staying on-brand.",
          },
        ],
      },
    ],
  },

  {
    id: "session-7",
    status: "done",
    guest: false,
    short: "S7 · GEO, China & luxury",
    number: "Session 7",
    date: "27 Nov 2026",
    title: "GEO, China's Social Ecosystem & Digital Without Dilution",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer" }],
    lead:
      "Three parts: Generative Engine Optimisation (how brands get named inside AI answers), China's platforms and how they compare with the West, and how luxury brands in Asia use digital without losing exclusivity.",
    stats: [
      { value: "8% vs 15%", label: "click rate with vs without a Google AI summary (Pew)" },
      { value: "~12%", label: "of URLs cited by AI assistants rank in Google's top 10" },
      { value: "1.44BN", label: "WeChat monthly users" },
      { value: "~70%", label: "of Xiaohongshu (RED) users search, ~800M searches a day" },
    ],
    takeaways: [
      {
        title: "GEO: from searching to asking",
        points: [
          "GEO = making your brand visible, accurate and recommended inside AI answers (ChatGPT, Gemini, AI Overviews & AI Mode, Perplexity, Copilot). SEO gets you listed; GEO gets you chosen.",
          "People outsource the decision: the AI compares for them. You are either mentioned or invisible. Only ~12% of URLs cited by AI assistants rank in Google's top 10.",
          "The 2023 Princeton & IIT Delhi paper that coined GEO: quotations (~+41%), statistics (~+30%) and cited sources lift visibility; keyword stuffing did worse than nothing. Smaller sites gain most.",
          "Fewer clicks (8% vs 15% with an AI summary), but AI-referred visits convert 60% better. Answers change on almost every run, so track share of AI answers over many prompts, not one screenshot.",
        ],
      },
      {
        title: "The GEO playbook",
        points: [
          "AI picks brands from memory + live search, splits questions into sub-searches (fan-out), trusts consensus from third parties (Reddit, YouTube, LinkedIn, Wikipedia) and favours fresh, clear pages.",
          "AI prefers brands that are clearly positioned, consistently described, repeated across sources and low in ambiguity. Validation, not reach: earned media, reviews and communities are back.",
          "6 steps: clarify the positioning → use real audience language → make the website easy to read → answer the questions (FAQs, comparisons, stats) → strengthen off-site presence → align everywhere and keep it fresh.",
          "Measure: share of AI answers, sentiment & accuracy, citations and AI referral traffic (GA4 “AI Assistant” channel). Tools: Profound, Semrush, Ahrefs Brand Radar, Peec AI, or a spreadsheet tracker.",
          "Risks: AI repeats stale facts, Google now treats manipulating AI answers as spam, and no one can promise a fixed “AI ranking”.",
        ],
      },
      {
        title: "China: one job per platform",
        points: [
          "A separate internet (no Google, Meta, YouTube or X), super-apps, content = commerce, creators everywhere, speed, and heavy regulation. 1.125BN internet users; livestream commerce RMB5–6TN in 2025.",
          "Xiaohongshu (RED) to discover & search · Douyin to entertain & convert · WeChat to retain & transact · Weibo to amplify & monitor · Bilibili to earn credibility · Kuaishou for trust at scale in smaller cities.",
          "WeChat (1.44BN MAU): Official Accounts, Mini Programs, Channels, WeChat Pay, WeCom. “Private traffic”: move buyers from paid media into owned channels, then re-engage them for free.",
          "RED: “seeding” (种草) through many authentic notes; KOCs beat celebrities. Douyin: half of sales now come from shelf and search; branded micro-dramas (KANS ~RMB6.2bn GMV in 12 months).",
          "Rules are strategy: AI content must be labelled (Sep 2025), new livestream selling rules (Feb 2026), credentials for expert content, PIPL for data leaving China.",
        ],
      },
      {
        title: "China vs the West",
        points: [
          "RED vs Instagram: RED is the search engine (useful beats pretty), Instagram is the feed. WeChat vs WhatsApp: an operating system for daily life vs messaging with business features. Douyin vs TikTok: same parent, Douyin shows where TikTok is heading (search, shelf, local services).",
          "Innovation flows both ways: TikTok Shop copies Douyin, Instagram Edits copies CapCut; Weibo and Zhihu started as China's Twitter and Quora.",
          "When Western brands stumble (Arc'teryx, Swatch, Dolce & Gabbana): cultural fluency is risk management. Starbucks vs Luckin: digital-native, app-first models win.",
          "For Singapore: Chinese tourists and Mandarin speakers are on RED and WeChat, and Chinese brands (Luckin, Chagee, Mixue, Pop Mart) are arriving fast.",
        ],
      },
      {
        title: "Luxury: digital without dilution",
        points: [
          "The paradox: luxury is rare, slow and meaningful; digital is fast, accessible and loud. Unboxings, dupes and “is it worth it?” debates make luxury more visible but less mysterious.",
          "Exclusivity moves from scarcity of access (price, few doors) to scarcity of intimacy (known by name, co-creation, access by invitation, the craft behind the story).",
          "In China, one client, three jobs: Douyin sparks attention → RED validates → WeChat converts and keeps the relationship. Outside China: IG as the window, TikTok for culture, YouTube for craft, LINE/Kakao for CRM.",
          "Three ways to resolve it: Louis Vuitton (access-led: The Louis in Shanghai, booked through a WeChat mini program), Chanel (restraint-led: no online fashion sales, generous with culture), LOEWE (participation-led: visitors design their own Tool Bag on LINE).",
        ],
      },
    ],
    reflection:
      "The link between the three parts surprised me: GEO and Xiaohongshu follow the same logic. In both cases the winner is the brand that answers real questions clearly and is validated by many independent voices, not the one that shouts loudest. China also shows that each platform does one job in the journey, which is a better way to plan than copying the same campaign everywhere. For our final project, I want to run the GEO audit from class on our brand and use it as our AI component.",
    games: [
      {
        type: "sort",
        title: "One job per platform",
        intro: "Tap a feature, then tap the Chinese platform it belongs to.",
        buckets: [
          { id: "red", name: "Xiaohongshu", desc: "Discover & search" },
          { id: "douyin", name: "Douyin", desc: "Entertain & convert" },
          { id: "wechat", name: "WeChat", desc: "Retain & transact" },
          { id: "weibo", name: "Weibo", desc: "Amplify & monitor" },
          { id: "bili", name: "Bilibili", desc: "Earn credibility" },
          { id: "kuai", name: "Kuaishou", desc: "Trust at scale" },
        ],
        items: [
          { label: "Pugongying creator marketplace", bucket: "red" },
          { label: "“Seeding” (种草) through notes", bucket: "red" },
          { label: "Ocean Engine & Qianchuan ads", bucket: "douyin" },
          { label: "Shelf commerce & branded micro-dramas", bucket: "douyin" },
          { label: "Mini Programs & WeCom", bucket: "wechat" },
          { label: "“Send a gift” and Official Accounts", bucket: "wechat" },
          { label: "Hot Search (热搜) & Super Topics", bucket: "weibo" },
          { label: "Danmaku comments & UP主 creators", bucket: "bili" },
          { label: "“Lao tie” (old friend) livestream selling", bucket: "kuai" },
        ],
      },
      {
        type: "order",
        title: "The GEO playbook",
        intro: "Put the six steps of the GEO playbook in order.",
        steps: [
          "Clarify the positioning",
          "Use real audience language",
          "Make the website easy to read",
          "Answer the questions (FAQs, comparisons, stats)",
          "Strengthen off-site presence",
          "Align everywhere and keep it fresh",
        ],
      },
      {
        type: "quiz",
        title: "GEO, China & luxury",
        intro: "Eight questions on Session 7.",
        questions: [
          {
            q: "Which tactics lifted visibility in AI answers in the original GEO study?",
            options: [
              "Keyword stuffing",
              "Quotations, statistics and cited sources",
              "Longer meta descriptions",
              "More backlinks only",
            ],
            answer: 1,
            why: "Quotations ~+41%, statistics ~+30%, cited sources 30–40%. Keyword stuffing did worse than doing nothing.",
          },
          {
            q: "What is the unit of success in GEO?",
            options: ["A #1 ranking on Google", "A mention or recommendation inside the AI answer", "Number of backlinks", "Page load speed"],
            answer: 1,
            why: "SEO gets you listed; GEO gets you chosen. You are either mentioned or invisible.",
          },
          {
            q: "Why should you track AI visibility across many runs, not one screenshot?",
            options: [
              "AI answers never mention brands",
              "The same prompt returns the same brand list less than 1 time in 100",
              "Screenshots are illegal",
              "AI answers are always identical",
            ],
            answer: 1,
            why: "Answers change from run to run and model to model, so measure share of AI answers over many prompts.",
          },
          {
            q: "Does Google say you need an llms.txt file to appear in AI search?",
            options: ["Yes, it is mandatory", "No, no special files or markup are needed", "Only for e-commerce", "Only in Singapore"],
            answer: 1,
            why: "Google says no AI system currently uses llms.txt; good SEO basics remain the foundation.",
          },
          {
            q: "A luxury watch brand wants to keep VIC clients engaged between boutique visits in China. Which platform leads?",
            options: ["Weibo", "Douyin", "WeChat", "Kuaishou"],
            answer: 2,
            why: "WeChat is the relationship: Official Account, mini program and private chats with client advisors.",
          },
          {
            q: "What does “private traffic” mean in China?",
            options: [
              "Hidden ads",
              "Moving buyers into owned channels (Official Account, WeCom groups, mini-program) to re-engage them for free",
              "Paid search on Baidu",
              "VPN usage",
            ],
            answer: 1,
            why: "It protects brands from rising traffic costs and from depending on one star host.",
          },
          {
            q: "On Xiaohongshu, whose posts do users trust most (Singapore/HK sample)?",
            options: ["Brand accounts", "Celebrities", "Other users' posts", "Government accounts"],
            answer: 2,
            why: "46.6% trust users' posts vs 22.9% for brand accounts, which is why KOCs and seeding work.",
          },
          {
            q: "Which strategy did Chanel use to protect exclusivity?",
            options: [
              "Access-led: book everything through a mini program",
              "Restraint-led: no online fashion sales, generous with culture",
              "Participation-led: customers design their own bag",
              "Discount livestreams",
            ],
            answer: 1,
            why: "Chanel restricts the product but is generous with culture, e.g. Espace Gabrielle Chanel in Shanghai.",
          },
        ],
      },
    ],
  },

  {
    id: "session-8",
    status: "done",
    guest: false,
    short: "S8 · China pt 2 & luxury",
    number: "Session 8",
    date: "4 Dec 2026",
    title: "China's Social Ecosystem (Part 2) & Digital Without Dilution",
    speakers: [{ name: "Madina Kalyayeva", role: "Lecturer" }],
    lead:
      "The last session. First, the rest of China's ecosystem: Weibo, Bilibili, Kuaishou, search, marketplaces and AI assistants, and how a foreign brand actually gets in. Then a deeper look at luxury: why digital doesn't have to dilute exclusivity, how the Asian luxury consumer behaves online, and how Louis Vuitton, Chanel and LOEWE solve the paradox.",
    stats: [
      { value: "561M", label: "Weibo monthly users, China's public square" },
      { value: "797M", label: "Kuaishou monthly users, 58% in tier-3 and smaller cities" },
      { value: "−30%", label: "Gucci's price cut on a small bag in France (€3,500 → €2,450)" },
      { value: "~340M", label: "luxury consumers in 2025, down from ~400M in 2022" },
    ],
    takeaways: [
      {
        title: "Weibo: China's public square",
        points: [
          "The closest thing to X: news breaks, celebrities talk to fans, and brands get noticed or criticised in public. Hot Search (热搜) is the national trending list, watched and regulated by the authorities; Super Topics (超话) host fan communities.",
          "561M monthly and 254M daily users (down ~3–5% a year), US$381M ad revenue in Q2 2026. AI-made creative was 50% of feed-ad spend in June 2026; Zhisou AI search tests DeepSeek models.",
          "Users' IP location is shown and large accounts must use real names. Celebrity marketing is still its strength (Wang Lao Ji × Erling Haaland: 5BN+ topic reads).",
          "Best for launches, ambassador campaigns, big cultural moments and social listening. Watch out: an ambassador scandal becomes your scandal and crises spread in hours, so monitor Weibo even if you don't advertise there.",
        ],
      },
      {
        title: "Bilibili & Kuaishou",
        points: [
          "Bilibili: Gen Z's long-form community. 371M monthly users, average age 26.5, 113 minutes a day, +28% ad growth (14 quarters in a row of 20%+). Expert UP主 creators and “danmaku” comments flying across the video.",
          "Bilibili is best for gaming, tech, education, anime and culture. Earn the community before you sell: sponsor creators, don't interrupt them.",
          "Kuaishou: trust-based commerce at scale. 797M monthly users, 58% in tier-3 and smaller cities, RMB1.6TN e-commerce GMV in 2025 through “lao tie” (old friend) selling, and Kling, a world-class AI video tool (RMB850M+ revenue in Q2 2026).",
          "Kuaishou is best for reaching China beyond the big cities: value-led categories, FMCG, agriculture and local brands. The tone is community and trust, not polish.",
        ],
      },
      {
        title: "The rest of the ecosystem & how foreign brands get in",
        points: [
          "Baidu (search, ~640M app users; classic search ads −19% as AI becomes half of core revenue), Zhihu (China's Quora), Taobao & Tmall (Tmall for brand flagship stores), JD.com (electronics and authenticity), Pinduoduo (value and group buying, owner of Temu).",
          "AI assistants are a new starting point for purchase research: Doubao (~382M), Qwen (~167M) and DeepSeek (~130M) monthly users; 250M people have tried agentic shopping in Alibaba's Qwen app.",
          "Entry routes: a verified WeChat Service Account (US$99/year), a RED Professional Account (CNY600/year; Juguang ads need a Chinese entity or agency), Tmall Global by invitation through a Tmall Partner agency, Douyin Global with a mainland agent. Cross-border limits: RMB5,000 per purchase and RMB26,000 a year.",
          "The usual route: test cross-border with a Tmall Partner and RED seeding → prove demand → set up a local entity for full advertising and CRM.",
          "Six takeaways: one job per platform, content is the store, own the relationship, peers beat polish, AI is already inside the apps, compliance is strategy.",
        ],
      },
      {
        title: "Luxury in 2026: a market signal",
        points: [
          "Gucci cut prices by up to 30% after 13 quarters of falling sales. Afford it ≠ want it: about a third of aspirational luxury consumers (BCG) paused spending, moving money to investments, wellness and experiences.",
          "The luxury market (€1,443bn) was flat in 2025, personal luxury goods €358bn (−2%). Experiences grow ~1.5x faster than goods; fewer, bigger clients (big spenders drive ~46–47% of personal luxury).",
          "About half of luxury consumers already use AI: 1 in 4 for discovery, 2 in 3 to compare products.",
          "Social media made luxury more visible but less mysterious: unboxings, dupes filmed side by side and “is it worth it?” debates. Visibility can create desire, but not attachment, and trust moves from the brand to its influencers.",
        ],
      },
      {
        title: "New exclusivity & the Sentient Consumer",
        points: [
          "Luxury DNA (heritage, craftsmanship, exclusivity, timelessness) meets digital DNA (speed, accessibility, entertainment, mass reach). How do you stay rare, slow and meaningful when platforms reward fast, frequent and loud?",
          "Digital only contradicts exclusivity if exclusivity means keeping people out. Old exclusivity = scarcity of access (price, few doors, you had to be there). New exclusivity = scarcity of intimacy (known by name, co-creation, access by invitation, seen by the right people, the craft behind the story).",
          "Digital ≠ disposable: the more a luxury brand blends into the platform norm, the more its equity is diluted.",
          "WGSN's Sentient Consumer is fluent in algorithms, so convenience no longer impresses. Three responses: frictionless ≠ memorable (add meaningful friction: the appointment, the wait, the ritual), design for the senses, and show the craft behind the story (Prada's hand-drawn campaign was praised; Dior faced backlash over automation).",
        ],
      },
      {
        title: "The Asian luxury consumer & the platform role map",
        points: [
          "Super-app native (WeChat, LINE, KakaoTalk), social-first discovery through creators, peer trust over brand voice (KOLs and KOCs), local pride with global prestige, experience as status (the check-in photo is the new logo), and Southeast Asia rising (480M+ social media users).",
          "China: one client, three jobs. Douyin is the stage (reach & desire), RedNote the proof (discovery & validation), WeChat the relationship (CRM & conversion).",
          "Exclusivity risk by platform: high for TikTok (looking like a mass brand) and Douyin (live-commerce price pressure); medium for Instagram (template sameness) and RedNote (dupes); low for YouTube (craft, but little reach without spend), WeChat and LINE/Kakao (risk: over-messaging top clients).",
          "Cases: Louis Vuitton is access-led (The Louis in Shanghai, booked through a WeChat mini program: digital manages access, real life creates desire, social amplifies). Chanel is restraint-led (no fashion e-commerce, generous with culture). LOEWE is participation-led (Crafted World in Tokyo: visitors design their own Tool Bag on LINE).",
          "Four takeaways: digital ≠ dilution, one job per platform, open content with gated access, and human craft wins.",
        ],
      },
    ],
    reflection:
      "This last session tied the course together for me. The China half showed that the same rule applies everywhere: give each platform one job and design the journey, not the post. The luxury half was the most interesting idea of the term: exclusivity is no longer about keeping people out, but about making the right people feel known. Open content and gated access is a strategy I could use for any premium brand, not only luxury. And the Gucci price cut is a good reminder that visibility on social media is not the same as desire.",
    games: [
      {
        type: "sort",
        title: "Old or new exclusivity?",
        intro: "Tap a description, then tap the kind of exclusivity it belongs to.",
        buckets: [
          { id: "old", name: "Scarcity of access", desc: "Old exclusivity" },
          { id: "new", name: "Scarcity of intimacy", desc: "New exclusivity" },
        ],
        items: [
          { label: "Price: few can afford it", bucket: "old" },
          { label: "Distribution: few doors, no e-commerce", bucket: "old" },
          { label: "Information: you had to be there to know", bucket: "old" },
          { label: "Relationship: known by name, not by segment", bucket: "new" },
          { label: "Participation: co-create, personalise, belong", bucket: "new" },
          { label: "Access by invitation or appointment, not price alone", bucket: "new" },
          { label: "Story: the craft behind the product", bucket: "new" },
        ],
      },
      {
        type: "sort",
        title: "Exclusivity risk by platform",
        intro: "From the platform role map: how risky is each platform for a luxury brand's exclusivity?",
        buckets: [
          { id: "high", name: "High risk", desc: "Can look mass" },
          { id: "med", name: "Medium risk", desc: "Watch the details" },
          { id: "low", name: "Low risk", desc: "Protects exclusivity" },
        ],
        items: [
          { label: "TikTok: culture & Gen Z", bucket: "high" },
          { label: "Douyin: attention & live commerce", bucket: "high" },
          { label: "Instagram: the brand window", bucket: "med" },
          { label: "RedNote: proof & search", bucket: "med" },
          { label: "YouTube: depth & craft", bucket: "low" },
          { label: "WeChat: relationship & access", bucket: "low" },
          { label: "LINE / Kakao: CRM outside China", bucket: "low" },
        ],
      },
      {
        type: "quiz",
        title: "Quick check: which platform leads?",
        intro: "The class exercise from the slides. Pick the platform you would lead with, using “one job per platform”.",
        questions: [
          {
            q: "A French skincare brand wants young urban women in Shanghai to discover and trust a new serum.",
            options: ["Kuaishou", "Xiaohongshu (RED)", "Weibo", "Bilibili"],
            answer: 1,
            why: "RED is the search engine of taste: notes and KOC reviews build discovery and trust before purchase.",
          },
          {
            q: "A luxury watch brand wants to keep VIC clients engaged between boutique visits.",
            options: ["Douyin", "Weibo", "WeChat", "Kuaishou"],
            answer: 2,
            why: "WeChat is the relationship: mini program, appointments and 1:1 chats with client advisors.",
          },
          {
            q: "A snack brand wants to sell 1 million packs in 1 week across China.",
            options: ["Douyin", "Zhihu", "Bilibili", "WeChat"],
            answer: 0,
            why: "Douyin entertains and converts at scale: short video and livestream with one-tap purchase. Kuaishou can support it beyond the big cities.",
          },
          {
            q: "A sportswear brand wants to ride the national mood during the Olympics.",
            options: ["Weibo", "RED", "Kuaishou", "Baidu"],
            answer: 0,
            why: "Weibo amplifies big cultural moments: Hot Search, Super Topics and athlete fandoms.",
          },
          {
            q: "A game studio wants to build a loyal community 2 years before launch.",
            options: ["Weibo", "Bilibili", "Kuaishou", "Tmall"],
            answer: 1,
            why: "Bilibili is Gen Z's long-form community for gaming and culture: earn respect with UP主 creators before you sell.",
          },
        ],
      },
      {
        type: "quiz",
        title: "China pt 2 & luxury",
        intro: "Seven questions on Session 8.",
        questions: [
          {
            q: "Which platform shows each user's IP location and requires real names for large accounts?",
            options: ["Bilibili", "Weibo", "Kuaishou", "Pinduoduo"],
            answer: 1,
            why: "Weibo has shown IP locations since 2022, and its Hot Search list is closely regulated.",
          },
          {
            q: "Where do 58% of Kuaishou's users live?",
            options: ["Shanghai and Beijing", "Overseas", "Tier-3 and smaller cities", "Hong Kong"],
            answer: 2,
            why: "Kuaishou reaches China beyond the big cities, with commerce built on trust in the host (“lao tie”).",
          },
          {
            q: "What is the usual route for a foreign brand entering China?",
            options: [
              "Open a local entity on day one",
              "Test cross-border with a Tmall Partner and RED seeding, prove demand, then set up a local entity",
              "Only use Weibo ads",
              "Sell only through Temu",
            ],
            answer: 1,
            why: "Cross-border lets you test demand first; full advertising and CRM need a local entity.",
          },
          {
            q: "Why did the slides open the luxury part with Gucci?",
            options: [
              "Gucci launched on Douyin",
              "Gucci cut prices by up to 30% after 13 quarters of falling sales",
              "Gucci stopped selling bags",
              "Gucci bought Kering",
            ],
            answer: 1,
            why: "Afford it ≠ want it: clients with money are asking whether the value is still there.",
          },
          {
            q: "What is “new exclusivity” according to the session?",
            options: ["Scarcity of access", "Scarcity of intimacy", "Higher prices", "No social media at all"],
            answer: 1,
            why: "Being known by name, co-creating and getting access by invitation: digital can deepen this instead of diluting it.",
          },
          {
            q: "What does the “Sentient Consumer” (WGSN) mean for luxury online?",
            options: [
              "Make every journey as fast as possible",
              "Add meaningful friction, design for the senses and show the craft",
              "Automate all content",
              "Post more often",
            ],
            answer: 1,
            why: "Frictionless ≠ memorable; Dior faced backlash for automation while Prada's hand-drawn campaign was praised.",
          },
          {
            q: "In China, which platform is “the proof” in the luxury journey?",
            options: ["WeChat", "Douyin", "RedNote (Xiaohongshu)", "Weibo"],
            answer: 2,
            why: "Douyin sparks attention, RedNote validates with notes and check-ins, WeChat converts and keeps the relationship.",
          },
        ],
      },
    ],
  },
];

/* =========================================================
   Progress (saved in the browser only)
   ========================================================= */
const STORE_KEY = "tdj-progress-v1";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
}
let progress = loadProgress();

function gameKey(sessionId, i) { return sessionId + ":" + i; }
function allGames() {
  const list = [];
  SESSIONS.filter(s => s.status === "done").forEach(s => (s.games || []).forEach((g, i) => list.push(gameKey(s.id, i))));
  return list;
}
function sessionDone(s) {
  return s.games && s.games.length && s.games.every((g, i) => progress[gameKey(s.id, i)]);
}
function markDone(sessionId, i, score, total) {
  progress[gameKey(sessionId, i)] = { score, total };
  saveProgress(progress);
  renderTabs();
  updatePill();
}
function updatePill() {
  const games = allGames();
  const done = games.filter(k => progress[k]).length;
  document.getElementById("progress-pill").textContent = `${done} / ${games.length} games`;
}

/* =========================================================
   Helpers
   ========================================================= */
const app = document.getElementById("app");
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) node.setAttribute(k, v);
  }
  children.flat().forEach(c => { if (c != null) node.append(c.nodeType ? c : document.createTextNode(c)); });
  return node;
}
function shuffle(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
function initials(name) { return name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase(); }

/* =========================================================
   Tabs
   ========================================================= */
function currentId() { return (location.hash || "#home").slice(1); }

function renderTabs() {
  const nav = document.getElementById("tabs");
  nav.innerHTML = "";
  const id = currentId();
  nav.append(el("a", { class: "tab", href: "#home", "aria-current": id === "home" ? "page" : false }, "Home"));
  SESSIONS.forEach(s => {
    const dot = el("span", { class: "dot" + (sessionDone(s) ? " done" : "") });
    nav.append(
      el("a", {
        class: "tab" + (s.status === "upcoming" ? " soon" : ""),
        href: "#" + s.id,
        "aria-current": id === s.id ? "page" : false,
      }, s.status === "done" ? dot : null, s.short)
    );
  });
}

/* =========================================================
   Pages
   ========================================================= */
function renderHome() {
  const done = SESSIONS.filter(s => s.status === "done");
  const upcoming = SESSIONS.filter(s => s.status === "upcoming");
  const guests = SESSIONS.filter(s => s.guest);

  app.append(
    el("section", { class: "hero" },
      el("h1", {}, "Test Drive Journal"),
      el("p", {},
        `My learning log for ${CONFIG.course} with ${CONFIG.lecturer}, from the first session to the last. One tab per session and guest speaker, each with what I learned and a short game to lock it in.`),
      el("div", { class: "meta" },
        el("span", { class: "chip" }, `${done.length} sessions logged`),
        el("span", { class: "chip" }, `${guests.length} guest & agency sessions`),
        el("span", { class: "chip" }, CONFIG.term),
      )
    ),
    el("div", { class: "section-head" },
      el("h2", {}, upcoming.length ? "Sessions so far" : "All sessions"),
      upcoming.length ? null : el("span", { class: "chip dark" }, "Course complete")),
    el("div", { class: "grid" }, done.map(sessionCard)),
    ...(upcoming.length ? [el("section", { class: "section" },
      el("div", { class: "section-head" },
        el("h2", {}, "Coming up"),
        el("span", { class: "chip dark" }, "From the syllabus")),
      el("div", { class: "grid" }, upcoming.map(sessionCard))
    )] : []),
    el("section", { class: "section" },
      el("div", { class: "card" },
        el("h3", {}, "Guest speakers & partners"),
        el("p", { style: "color:var(--muted);margin:0" },
          "LaunchLab (Yibo, Nirvan, Rishabh) · Nick Goh (Yellow Pages Singapore & YP Academy) · Cindy Leong (LinkedIn) · Vitaliy Nechaev (Cape.io) · agency case: M&C Saatchi Performance × WWF Singapore.")
      )
    )
  );
}

function sessionCard(s) {
  const gamesCount = (s.games || []).length;
  const doneCount = (s.games || []).filter((g, i) => progress[gameKey(s.id, i)]).length;
  return el("a", { class: "card session-card" + (s.status === "upcoming" ? " soon" : ""), href: "#" + s.id },
    el("div", { class: "when" }, s.number + (s.date ? " · " + s.date : "")),
    el("h3", {}, s.title),
    el("p", {}, s.lead),
    el("div", { class: "foot" },
      s.guest ? el("span", { class: "chip guest" }, "Guest / agency") : el("span", { class: "chip dark" }, "Lecture"),
      s.status === "done"
        ? el("span", { style: "font-weight:600;color:" + (doneCount === gamesCount ? "var(--good)" : "var(--blue)") },
            `${doneCount}/${gamesCount} games`)
        : el("span", { style: "color:var(--muted)" }, "Coming soon")
    )
  );
}

function renderSession(s) {
  app.append(
    el("section", { class: "session-hero" },
      el("div", { class: "kicker" }, s.number + (s.date ? " · " + s.date : "") + (s.guest ? " · Guest session" : "")),
      el("h1", {}, s.title),
      el("p", { class: "lead" }, s.lead),
      s.speakers ? el("div", { class: "speakers" }, s.speakers.map(sp =>
        el("div", { class: "speaker" },
          el("span", { class: "avatar" }, initials(sp.name)),
          el("div", {}, el("strong", {}, sp.name), el("small", {}, sp.role))
        ))) : null
    )
  );

  if (s.status === "upcoming") {
    app.append(el("div", { class: "card soon-box" },
      el("div", { class: "big" }, "🚧"),
      el("h2", {}, "Coming soon"),
      el("p", { style: "color:var(--muted)" }, "This tab will be filled in after the session, with takeaways and a new game.")
    ));
    return;
  }

  if (s.stats) app.append(el("div", { class: "stats" }, s.stats.map(st => el("div", { class: "stat" }, el("b", {}, st.value), el("span", {}, st.label)))));

  app.append(
    el("section", { class: "section" },
      el("h2", {}, "What I learned"),
      el("div", { class: "takeaways" }, s.takeaways.map((t, i) =>
        el("div", { class: "card takeaway" },
          el("h3", {}, el("span", { class: "num" }, String(i + 1)), t.title),
          el("ul", {}, t.points.map(p => el("li", {}, p)))
        )))
    )
  );

  if (s.reflection) {
    app.append(el("section", { class: "section" },
      el("div", { class: "card reflection" }, el("h3", {}, "My reflection"), el("p", {}, s.reflection))));
  }

  if (s.games && s.games.length) {
    const holder = el("div");
    const tabs = el("div", { class: "tabs-inner" });
    const show = idx => {
      [...tabs.children].forEach((b, j) => b.setAttribute("aria-current", j === idx ? "page" : "false"));
      holder.innerHTML = "";
      holder.append(renderGame(s, idx));
    };
    s.games.forEach((g, i) => {
      const doneMark = progress[gameKey(s.id, i)] ? " ✓" : "";
      tabs.append(el("button", { class: "tab", type: "button", onclick: () => show(i) }, `Game ${i + 1}: ${g.title}${doneMark}`));
    });
    app.append(el("section", { class: "section" }, el("h2", {}, "Play to remember"), s.games.length > 1 ? tabs : null, holder));
    show(0);
  }
}

/* =========================================================
   Games
   ========================================================= */
function gameShell(g, scoreText) {
  const score = el("span", { class: "score" }, scoreText || "");
  const body = el("div", { class: "game-body" });
  const box = el("div", { class: "game" }, el("div", { class: "game-head" }, el("h3", {}, g.title), score), body);
  return { box, body, score };
}

function finishBox(body, score, total, restart) {
  const pct = Math.round((score / total) * 100);
  const msg = pct === 100 ? "Perfect — you nailed it!" : pct >= 70 ? "Great job! Nearly there." : "Good try — have another go.";
  body.innerHTML = "";
  body.append(el("div", { class: "done-box" },
    el("div", { class: "big" }, `${score}/${total}`),
    el("p", { style: "font-weight:600;margin-top:8px" }, msg),
    el("div", { class: "btn-row", style: "justify-content:center" }, el("button", { class: "btn", type: "button", onclick: restart }, "Play again"))
  ));
}

function renderGame(s, idx) {
  const g = s.games[idx];
  if (g.type === "quiz") return quizGame(s, idx, g);
  if (g.type === "sort") return sortGame(s, idx, g);
  if (g.type === "order") return orderGame(s, idx, g);
  return el("p", {}, "Unknown game type");
}

function quizGame(s, idx, g) {
  const { box, body, score } = gameShell(g);
  let i = 0, points = 0;
  const qs = g.questions;

  const start = () => { i = 0; points = 0; renderQ(); };
  const renderQ = () => {
    score.textContent = `Score ${points}/${qs.length}`;
    body.innerHTML = "";
    if (i === 0 && g.intro) body.append(el("p", { class: "game-intro" }, g.intro));
    const q = qs[i];
    const fb = el("div");
    const next = el("div", { class: "btn-row" });
    const opts = el("div", { class: "options" });
    q.options.forEach((o, k) => {
      opts.append(el("button", {
        class: "opt", type: "button",
        onclick: e => {
          [...opts.children].forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add("correct"); });
          const right = k === q.answer;
          if (right) points++; else e.currentTarget.classList.add("wrong");
          score.textContent = `Score ${points}/${qs.length}`;
          fb.replaceWith(el("div", { class: "feedback " + (right ? "good" : "bad") },
            el("strong", {}, right ? "Correct! " : "Not quite. "), q.why || ""));
          next.append(el("button", {
            class: "btn", type: "button",
            onclick: () => {
              i++;
              if (i < qs.length) renderQ();
              else { markDone(s.id, idx, points, qs.length); finishBox(body, points, qs.length, start); }
            },
          }, i < qs.length - 1 ? "Next question →" : "See my score"));
        },
      }, o));
    });
    body.append(el("div", { class: "q-count" }, `Question ${i + 1} of ${qs.length}`), el("div", { class: "q-text" }, q.q), opts, fb, next);
  };
  start();
  return box;
}

function sortGame(s, idx, g) {
  const { box, body, score } = gameShell(g);
  let state, selected, mistakes;

  const start = () => {
    state = shuffle(g.items).map(it => ({ ...it, placed: null }));
    selected = null; mistakes = 0;
    render();
  };

  const render = () => {
    const placedCount = state.filter(x => x.placed).length;
    score.textContent = `${placedCount}/${state.length} sorted · ${mistakes} miss${mistakes === 1 ? "" : "es"}`;
    body.innerHTML = "";
    if (g.intro) body.append(el("p", { class: "game-intro" }, g.intro));
    const pool = el("div", { class: "pool" });
    state.filter(x => !x.placed).forEach(item => {
      pool.append(el("button", {
        class: "token" + (selected === item ? " selected" : ""), type: "button",
        onclick: () => { selected = selected === item ? null : item; render(); },
      }, item.label));
    });
    if (!pool.children.length) pool.append(el("span", { class: "hint", style: "margin:0" }, "All sorted!"));
    body.append(el("div", { class: "hint" }, selected ? `Now tap the right category for “${selected.label}”.` : "Tap an item to pick it up."), pool);

    const buckets = el("div", { class: "buckets" });
    g.buckets.forEach(b => {
      const placed = el("div", { class: "placed" }, state.filter(x => x.placed === b.id).map(x => el("span", { class: "token correct" }, x.label)));
      const node = el("button", {
        class: "bucket" + (selected ? " armed" : ""), type: "button",
        onclick: () => {
          if (!selected) return;
          if (selected.bucket === b.id) {
            selected.placed = b.id; selected = null; render();
            if (state.every(x => x.placed)) {
              const pts = Math.max(0, state.length - mistakes);
              markDone(s.id, idx, pts, state.length);
              setTimeout(() => finishBox(body, pts, state.length, start), 450);
            }
          } else {
            mistakes++;
            node.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 250 });
            node.style.borderColor = "var(--bad)";
            setTimeout(() => { node.style.borderColor = ""; }, 400);
            score.textContent = `${state.filter(x => x.placed).length}/${state.length} sorted · ${mistakes} miss${mistakes === 1 ? "" : "es"}`;
          }
        },
      }, el("h4", {}, b.name), el("p", {}, b.desc), placed);
      buckets.append(node);
    });
    body.append(buckets);
  };
  start();
  return box;
}

function orderGame(s, idx, g) {
  const { box, body, score } = gameShell(g);
  let order, checked;

  const start = () => {
    do { order = shuffle(g.steps); } while (order.every((x, i) => x === g.steps[i]));
    checked = false;
    render();
  };

  const move = (i, d) => {
    const j = i + d;
    [order[i], order[j]] = [order[j], order[i]];
    checked = false;
    render();
  };

  const render = () => {
    score.textContent = checked ? `${order.filter((x, i) => x === g.steps[i]).length}/${g.steps.length} in place` : `${g.steps.length} steps`;
    body.innerHTML = "";
    if (g.intro) body.append(el("p", { class: "game-intro" }, g.intro));
    const list = el("ol", { class: "order-list" });
    order.forEach((step, i) => {
      const cls = checked ? (step === g.steps[i] ? " correct" : " wrong") : "";
      list.append(el("li", { class: "order-item" + cls },
        el("span", { class: "pos" }, String(i + 1)),
        el("span", { class: "label" }, step),
        el("span", { class: "moves" },
          el("button", { type: "button", "aria-label": "Move up", disabled: i === 0, onclick: () => move(i, -1) }, "↑"),
          el("button", { type: "button", "aria-label": "Move down", disabled: i === order.length - 1, onclick: () => move(i, 1) }, "↓"))
      ));
    });
    body.append(list, el("div", { class: "btn-row" },
      el("button", {
        class: "btn", type: "button",
        onclick: () => {
          checked = true;
          const right = order.filter((x, i) => x === g.steps[i]).length;
          if (right === g.steps.length) { markDone(s.id, idx, right, g.steps.length); finishBox(body, right, g.steps.length, start); }
          else render();
        },
      }, "Check my order"),
      el("button", { class: "btn ghost", type: "button", onclick: start }, "Shuffle again")
    ));
  };
  start();
  return box;
}

/* =========================================================
   Router
   ========================================================= */
function route() {
  const id = currentId();
  app.innerHTML = "";
  renderTabs();
  const s = SESSIONS.find(x => x.id === id);
  if (s) { renderSession(s); document.title = s.short + " · Test Drive Journal"; }
  else { renderHome(); document.title = "Test Drive Journal"; }
  const active = document.querySelector('.tab[aria-current="page"]');
  if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
  window.scrollTo(0, 0);
}

document.getElementById("brand-sub").textContent = `${CONFIG.course} · ESSEC`;
document.getElementById("footer-text").textContent =
  `Built by ${CONFIG.studentName} for ${CONFIG.course} · ${CONFIG.school} · ${CONFIG.term}. Designed with Claude, stored on GitHub, deployed on Vercel.`;

window.addEventListener("hashchange", route);
updatePill();
route();
