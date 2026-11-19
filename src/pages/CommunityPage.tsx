import { Helmet } from "react-helmet-async";
import { MessageCircle, CheckCircle, Users, BookOpen, Code2, Lightbulb, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";
import MentorshipPricing from "@/components/MentorshipPricing";
import MentorshipApply from "@/components/MentorshipApply";
import { communityFaqs as faqs } from "@/data/seo-faqs.mjs";

const WHATSAPP_LINK = "https://chat.whatsapp.com/KelcJYaEABL4HAwlo6VP1a";

// The 10-page PDF this page used to hand out. The whole guide is now on the
// page itself — interactive, linkable section by section, and nothing to
// download on mobile data — but the file stays for anyone who wants it
// offline, and it is still in the sitemap.
const GUIDE_PDF = "/beginners-guide-to-web-development-bless-kimbi.pdf";

/** What you are paying for, and what you are not. Said up front, on purpose. */
const honesty = [
  {
    title: "This is a paid mentorship.",
    desc: "I teach you a skill, personally, with real sessions and real feedback. I also paid to learn this skill, with money, time and many late nights. The fee covers my time, the live sessions and the attention I give each mentee.",
  },
  {
    title: "I do not guarantee you will make money.",
    desc: "I will show you how people find clients and earn from web development, but I can't promise income at the end. What you earn depends on how much you practise, how consistent you are and what you do with the skill.",
  },
  {
    title: "This is not a job programme.",
    desc: "You are coming for mentorship. I am not hiring you or placing you in a job when the plan ends. You leave with a skill, projects and guidance, and the next step is yours.",
  },
  {
    title: "Web development only.",
    desc: "I teach building websites and web applications, with and without code. I don't teach other areas such as data science, cybersecurity or mobile apps in this mentorship.",
  },
];

const basics = [
  { title: "Frontend", desc: "Everything the user sees and clicks: layouts, colours, buttons, forms and animations. Built with HTML, CSS and JavaScript." },
  { title: "Backend", desc: "The engine behind the scenes: databases, user accounts, payments and logic. Built with tools like Node.js, PHP or Python." },
  { title: "Full stack", desc: "Comfortable with both frontend and backend. This is a goal, not a starting point. Start with frontend first." },
  { title: "Web design", desc: "Planning how a site looks and feels before it is built. Good developers understand design, and it makes your work far more valuable to clients." },
];

const routes = [
  { title: "The no-code path", desc: "WordPress with Elementor, Webflow, Framer and Wix let you build beautiful sites visually. You can start earning faster, and many small businesses only need this. Covered in the 1 and 2 Month plans." },
  { title: "The code path", desc: "HTML, CSS, JavaScript and later frameworks like React. It takes longer, but you get full control, deeper understanding and more career options. Covered in the Custom plan." },
];

// Timelines assume one to two hours of practice a day. They are deliberately
// generous: the point is to stop people abandoning CSS after four days.
const roadmap = [
  { n: "1", title: "HTML", time: "1–2 weeks", desc: "Structure a page: headings, paragraphs, images, links, lists and forms. This is the easiest part, so don't stay here too long." },
  { n: "2", title: "CSS", time: "3–4 weeks", desc: "Colours, fonts, spacing, Flexbox, Grid and responsive design so your sites look good on phones. Most people in Africa browse on phones, so this matters a lot." },
  { n: "3", title: "JavaScript", time: "6–8 weeks", desc: "Make pages interactive: variables, functions, arrays, the DOM, events and fetching data from an API. This is where it gets challenging, and exciting." },
  { n: "4", title: "Git and GitHub", time: "1 week", desc: "Save your work, track changes and show your projects to the world. Your GitHub profile becomes part of your CV." },
  { n: "5", title: "Put your work online", time: "A few days", desc: "Publish projects for free with Netlify, Vercel or GitHub Pages. A live link you can send to people is worth more than any certificate." },
  { n: "6", title: "Level up", time: "Ongoing", desc: "Pick a framework like React or Next.js, or go deeper into WordPress and Webflow for client work. Only after you are comfortable with JavaScript." },
];

const toolkit = [
  "VS Code for writing code. Free and used by professionals everywhere.",
  "Google Chrome and its DevTools, to inspect and debug any website.",
  "A GitHub account to store and share your projects.",
  "Figma or Canva for planning simple designs before you build.",
];

const freeResources = [
  "freeCodeCamp for structured lessons and certifications.",
  "The Odin Project for a full, project-based curriculum.",
  "MDN Web Docs for trusted explanations of HTML, CSS and JavaScript.",
  "W3Schools for quick examples when you forget something.",
  "YouTube: Traversy Media, Kevin Powell and Net Ninja.",
];

const projects = [
  { title: "1. Personal portfolio", desc: "A simple site about you, your skills and your projects. Update it as you grow." },
  { title: "2. Local business page", desc: "Pick a restaurant, salon or shop near you and design the website they deserve." },
  { title: "3. To-do app", desc: "Add, complete and delete tasks. Perfect JavaScript practice." },
  { title: "4. Weather app", desc: "Use a free weather API to show live data. Your first taste of real data." },
  { title: "5. Rebuild a site you love", desc: "Recreate the look of a site you admire. You learn a lot from copying good design." },
  { title: "6. Your own idea", desc: "Solve a small problem in your life or community. These make the best portfolio pieces." },
];

const aiRules = [
  { lead: "Use it as a tutor, not a crutch.", rest: "Ask it to explain concepts simply, then try the exercise yourself." },
  { lead: "Never paste code you don't understand.", rest: "If you can't explain it, ask the AI to walk you through it line by line." },
  { lead: "Struggle first.", rest: "Give yourself twenty minutes on a problem before asking for help. That struggle is where learning happens." },
  { lead: "Use it to debug and review.", rest: "Paste your error and ask why it happened, not just how to fix it." },
  { lead: "Keep building your own judgement.", rest: "AI is sometimes confidently wrong. Knowing the basics is how you catch it." },
];

const mindset = [
  "Compare yourself to who you were last month, not to someone with ten years of experience.",
  "Keep a wins list. Write down every small thing you figure out, and read it on hard days.",
  "Share your progress online. You'll be surprised how many people are cheering for you.",
  "You don't need to know everything. You need to know more than your client and care enough to solve their problem.",
  "Don't learn alone. A mentor or community makes the doubt much quieter.",
];

const firstClient = [
  { lead: "Start close to home.", rest: "Friends, family, your church, your school, the shop down the street. Many have no website at all." },
  { lead: "Show before you ask.", rest: "Build a quick demo of what their site could look like. People say yes to what they can see." },
  { lead: "Be visible.", rest: "Post your projects on WhatsApp status, TikTok, Instagram and LinkedIn. People hire who they remember." },
  { lead: "Charge fairly, then raise your prices.", rest: "Your first projects are about experience and testimonials." },
  { lead: "Deliver well and ask for referrals.", rest: "One happy client can bring you three more." },
];

const mistakes = [
  { title: "Tutorial hell", desc: "Watching course after course without building anything yourself." },
  { title: "Learning everything at once", desc: "Jumping between Python, React and design in one week. Focus wins." },
  { title: "Skipping the basics", desc: "Rushing to frameworks before you understand HTML, CSS and JavaScript." },
  { title: "Copying without understanding", desc: "Especially with AI. If you can't explain it, you don't own it." },
  { title: "Learning alone", desc: "No feedback, no accountability, and it is easier to give up." },
  { title: "Quitting too early", desc: "The first three months are the hardest. It gets easier, I promise." },
];

const whyMe = [
  { lead: "You skip years of confusion.", rest: "I show you what matters and what to ignore." },
  { lead: "You never stay stuck for long.", rest: "When you hit a wall, you have someone to ask." },
  { lead: "You stay accountable.", rest: "Regular sessions keep you moving when motivation drops." },
  { lead: "You learn from someone local who does this for real.", rest: "I understand the Cameroonian and African market, and I also work with international clients." },
  { lead: "You learn a skill that can pay.", rest: "I teach the client side too, though how far you take it is up to you." },
];

const benefits = [
  {
    icon: Code2,
    title: "Code Reviews",
    desc: "Share your projects and get honest, constructive feedback to level up faster.",
  },
  {
    icon: BookOpen,
    title: "Weekly Tips & Resources",
    desc: "Curated learning resources, tutorials, and industry insights dropped every week.",
  },
  {
    icon: MessageCircle,
    title: "Direct Q&A",
    desc: "Ask questions and get real answers. No gatekeeping, no judgment.",
  },
  {
    icon: Lightbulb,
    title: "Project Ideas & Challenges",
    desc: "Never run out of things to build. Regular challenges to sharpen your skills.",
  },
  {
    icon: Users,
    title: "Peer Community",
    desc: "Connect with learners and professionals from around the world on the same journey.",
  },
  {
    icon: Star,
    title: "Career Guidance",
    desc: "Advice on freelancing, getting clients, building a portfolio, and breaking into tech.",
  },
];

/** The numbered heading every section on this page opens with. */
const SectionHead = ({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) => (
  <>
    <span className="section-label">{eyebrow}</span>
    <h2 className="heading-serif text-2xl md:text-4xl mb-6">{children}</h2>
  </>
);

/** A bullet whose first few words carry the point. */
const LeadBullet = ({ lead, rest }: { lead: string; rest: string }) => (
  <li className="flex items-start gap-3 font-body text-muted-foreground leading-relaxed">
    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 shrink-0" aria-hidden="true" />
    <span>
      <strong className="text-navy font-semibold">{lead}</strong> {rest}
    </span>
  </li>
);

/** Small bordered card used for the two- and three-up explainer grids. */
const NoteCard = ({ title, desc }: { title: string; desc: string }) => (
  <div className="internal-card">
    <h3 className="internal-card-title">{title}</h3>
    <p className="internal-card-text">{desc}</p>
  </div>
);

/** Tinted aside for the advice that is worth stopping on. */
const Callout = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-muted border-l-4 border-gold p-5 sm:p-6 my-7">
    <p className="font-body font-semibold text-gold mb-1">{title}</p>
    <p className="font-body text-muted-foreground leading-relaxed">{children}</p>
  </div>
);

const CommunityPage = () => (
  <LenisSmoothScroll>
    <Helmet>
      <title>Learn Web Development: Free Guide &amp; Mentorship | Bless Kimbi</title>
      <meta
        name="description"
        content="Free beginner's guide to web development: the roadmap, the tools, projects to build, AI and your first client. Plus one-on-one mentorship with Bless Kimbi from 25,000 FCFA."
      />
      <link rel="canonical" href="https://blesskimbi.com/community/" />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Learn Web Development: Free Guide &amp; Mentorship | Bless Kimbi" />
      <meta
        property="og:description"
        content="Free beginner's guide to web development: the roadmap, the tools, projects to build, AI and your first client. Plus one-on-one mentorship with Bless Kimbi from 25,000 FCFA."
      />
      <meta property="og:url" content="https://blesskimbi.com/community" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Learn Web Development: Free Guide &amp; Mentorship | Bless Kimbi" />
      <meta
        name="twitter:description"
        content="Free beginner's guide to web development: the roadmap, the tools, projects to build, AI and your first client. Plus one-on-one mentorship with Bless Kimbi from 25,000 FCFA."
      />
      <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
    </Helmet>

    <Navbar />
    <div className="relative min-h-screen bg-background overflow-x-clip">
      <main className="pt-32 pb-20 relative z-10">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-6">
            Mentorship &amp; free guide
          </span>
          <h1 className="heading-serif text-3xl sm:text-5xl md:text-6xl mb-5">
            Learn <span className="text-gradient-primary">Web Development</span>
          </h1>
          <p className="text-muted-foreground font-body text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            You asked how to start, so here is the full picture: what I teach,
            what each plan costs, what to expect, and the complete beginner's
            guide, free to read right here, whatever you decide.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a href="#pricing" className="btn-green w-full sm:w-auto px-8 py-4 text-base">
              See plans &amp; prices
            </a>
            <a href="#guide" className="btn-outline-navy w-full sm:w-auto px-8 py-4 text-base">
              <BookOpen size={20} aria-hidden="true" />
              Read the free guide
            </a>
          </div>
          <p className="text-muted-foreground font-body text-sm mt-4">
            The guide is free · Mentorship from 25,000 FCFA · Buea, Cameroon
          </p>
        </section>

        {/* ── 01 Read this first ───────────────────────────────────────────── */}
        <section id="read-first" className="max-w-4xl mx-auto px-6 mb-20 scroll-mt-28">
          <SectionHead eyebrow="01 / Read this first">Thank you for reaching out</SectionHead>
          <p className="font-body text-navy text-lg leading-relaxed mb-8">
            Many of you have messaged me saying "I want to learn web
            development." I love that, and I want to help. Before you choose a
            plan, I want to be completely clear about what my mentorship is and
            what it is not.
          </p>
          <div className="rounded-[2rem] bg-navy text-background p-6 sm:p-9">
            <h3 className="font-display text-xl md:text-2xl mb-6">What you are paying for</h3>
            <div className="space-y-6">
              {honesty.map(({ title, desc }, i) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-gold text-background font-body font-bold text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-body font-semibold mb-1">{title}</p>
                    <p className="font-body text-sm text-background/70 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 02 Plans & pricing ───────────────────────────────────────────── */}
        <section id="pricing" className="max-w-6xl mx-auto px-6 mb-20 scroll-mt-28">
          <div className="max-w-3xl">
            <SectionHead eyebrow="02 / Plans & pricing">Choose how you want to learn</SectionHead>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Prices are set in US dollars. Pick your currency to see an
              approximate amount in your local money. In Cameroon and the CFA
              franc zone, the price is exactly{" "}
              <strong className="text-navy">25,000 FCFA</strong> for one month
              and <strong className="text-navy">50,000 FCFA</strong> for two
              months.
            </p>
          </div>
          <MentorshipPricing communityLink={WHATSAPP_LINK} />
          <p className="font-body text-sm text-muted-foreground mt-6">
            Spots are limited. I keep the number of mentees small so each person
            gets real attention.
          </p>
        </section>

        {/* ── 03 Who it's for ──────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 mb-20">
          <div className="internal-card p-5 sm:p-8 md:p-10">
            <SectionHead eyebrow="03 / Who this is for">Is this you?</SectionHead>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-6">
              The guide, the mentorship and the community are all for anyone who
              wants to get into software development but doesn't know where to
              start, or has started but feels stuck. They are also for
              experienced developers who want to collaborate, share knowledge,
              and connect with like-minded builders.
            </p>
            <ul className="space-y-3">
              {[
                "Complete beginners with no coding experience",
                "Self-taught developers looking for structure and feedback",
                "Students studying computer science or IT",
                "Professionals who want to collaborate and share knowledge",
                "Anyone who wants to build a website or web app",
                "TikTok followers who want to go beyond watching and start building",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground font-body">
                  <CheckCircle size={18} className="text-gold mt-0.5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 04 The guide starts ──────────────────────────────────────────── */}
        <section id="guide" className="max-w-4xl mx-auto px-6 mb-20 scroll-mt-28">
          <SectionHead eyebrow="04 / Start here">Welcome, future developer</SectionHead>
          <p className="font-body text-muted-foreground leading-relaxed mb-4">
            If you messaged me something like "I want to learn web development
            but I don't know where to start", well done. Many people think about
            it for years and never send that message. You already took the first
            step.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed">
            Everything below is the guide I wish someone had handed me when I was
            starting out. It is simple, honest and practical. There is no promise
            that you will be rich in thirty days, just a clear picture of what
            web development is, how to learn it, and how to turn it into real
            income. It is free, whether or not you join a plan.
          </p>
          <Callout title="How to use this guide">
            Don't try to do everything at once. Pick one step, give it your full
            attention for a few weeks, then move to the next. Slow and consistent
            beats fast and scattered every single time.
          </Callout>
          <p className="font-body text-sm text-muted-foreground">
            Prefer to read offline?{" "}
            <a href={GUIDE_PDF} download className="text-gold font-semibold hover:underline">
              The original 10-page PDF is still here.
            </a>
          </p>
        </section>

        {/* ── 05 The basics ────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="max-w-3xl">
            <SectionHead eyebrow="05 / The basics">What web development really is</SectionHead>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Web development is the work of building websites and web
              applications. Every site you visit, from a small restaurant page in
              Buea to platforms like YouTube, was built by people who learned the
              same basics you are about to learn.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {basics.map((item) => (
              <NoteCard key={item.title} {...item} />
            ))}
          </div>
          <p className="font-body text-muted-foreground leading-relaxed max-w-3xl">
            A simple way to remember it: HTML is the skeleton, CSS is the skin
            and clothes, and JavaScript is the brain and muscles that make things
            move.
          </p>
        </section>

        {/* ── 06 Two paths ─────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="max-w-3xl">
            <SectionHead eyebrow="06 / Choose your route">Two paths: with code and without code</SectionHead>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              You can build professional websites for paying clients without
              writing code, and you can also learn to code from scratch. Both
              paths are valid. They lead to slightly different places.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {routes.map((item) => (
              <NoteCard key={item.title} {...item} />
            ))}
          </div>
          <div className="max-w-3xl">
            <Callout title="My honest advice">
              Learn both. No-code tools help you earn sooner and build confidence
              with real clients. Code makes you unstoppable because you can build
              anything and fix anything.
            </Callout>
          </div>
        </section>

        {/* ── 07 Roadmap ───────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 mb-20">
          <SectionHead eyebrow="07 / Step by step">Your learning roadmap</SectionHead>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            Follow these steps in order. The timelines assume about one to two
            hours of practice every day. If you have less time, that's fine. Just
            keep going.
          </p>
          <ol className="divide-y divide-border">
            {roadmap.map(({ n, title, time, desc }) => (
              <li key={n} className="flex items-start gap-5 py-5">
                <span className="w-11 h-11 rounded-full bg-gold text-background font-display font-bold text-lg flex items-center justify-center shrink-0">
                  {n}
                </span>
                <div>
                  <p className="font-body">
                    <strong className="text-navy font-semibold">{title}</strong>
                    <span className="ml-3 text-xs font-semibold uppercase tracking-widest text-gold">{time}</span>
                  </p>
                  <p className="font-body text-muted-foreground leading-relaxed mt-1">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 08 Toolkit ───────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="max-w-3xl">
            <SectionHead eyebrow="08 / Your toolkit">Tools and free resources</SectionHead>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="internal-card p-6 sm:p-8">
              <h3 className="font-display text-navy text-lg mb-4">What to install</h3>
              <ul className="space-y-3">
                {toolkit.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-muted-foreground text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="internal-card p-6 sm:p-8">
              <h3 className="font-display text-navy text-lg mb-4">Where to learn for free</h3>
              <ul className="space-y-3">
                {freeResources.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-muted-foreground text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="max-w-3xl">
            <Callout title="About your laptop">
              You don't need the most expensive laptop. 8GB of RAM is
              comfortable, and 4GB can work for the basics. A phone is fine for
              reading and watching lessons, but you will need a computer to
              really build.
            </Callout>
          </div>
        </section>

        {/* ── 09 Projects ──────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="max-w-3xl">
            <SectionHead eyebrow="09 / Learn by doing">Build real projects</SectionHead>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Watching tutorials feels productive, but you only truly learn when
              you build something on your own and get stuck. Aim for these:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((item) => (
              <NoteCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        {/* ── 10 AI ────────────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 mb-20">
          <SectionHead eyebrow="10 / The new reality">AI and coding: friend or threat?</SectionHead>
          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            Almost every beginner asks me: "Bless, is AI going to replace
            developers? Is it still worth learning?" Yes, it is absolutely worth
            learning. But the way we work has changed. ChatGPT, Claude and GitHub
            Copilot can write code in seconds. What they can't do is understand
            your client, decide what to build, notice when something is wrong, or
            take responsibility for the result. That is your job.
          </p>
          <h3 className="font-display text-navy text-lg mb-4">My rules for learning with AI</h3>
          <ul className="space-y-3">
            {aiRules.map((rule) => (
              <LeadBullet key={rule.lead} {...rule} />
            ))}
          </ul>
          <Callout title="Think of it this way">
            AI is like a calculator for developers. A calculator didn't replace
            people who understand maths. It made them faster. Learn the maths
            first.
          </Callout>
        </section>

        {/* ── 11 Mindset ───────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 mb-20">
          <SectionHead eyebrow="11 / Your mindset">Imposter syndrome is normal</SectionHead>
          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            At some point you will look at other developers online and think,
            "Everyone is better than me. Maybe I should quit." That feeling is
            called imposter syndrome, and almost every developer I know has felt
            it, including me. Experienced developers search basic things on
            Google every day. Being a developer is not about knowing all the
            answers. It is about knowing how to find them.
          </p>
          <ul className="space-y-3">
            {mindset.map((item) => (
              <li key={item} className="flex items-start gap-3 font-body text-muted-foreground leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-gold pl-6 my-8 font-display text-navy text-xl md:text-2xl leading-snug">
            "Feeling like a beginner doesn't mean you are failing. It means you
            are growing."
          </blockquote>
        </section>

        {/* ── 12 First client ──────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 mb-20">
          <SectionHead eyebrow="12 / Turn skills into income">Getting your first client</SectionHead>
          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            I give talks on this in the tech community I help run, because it is
            the moment everything becomes real. You don't need to be an expert to
            get your first client. You need to be useful.
          </p>
          <ul className="space-y-3">
            {firstClient.map((item) => (
              <LeadBullet key={item.lead} {...item} />
            ))}
          </ul>
        </section>

        {/* ── 13 Mistakes ──────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="max-w-3xl">
            <SectionHead eyebrow="13 / Save yourself time">Mistakes to avoid</SectionHead>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mistakes.map((item) => (
              <NoteCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        {/* ── 14 The mentor ────────────────────────────────────────────────── */}
        <section id="about-bless" className="max-w-4xl mx-auto px-6 mb-20 scroll-mt-28">
          <div className="marsha-card p-5 sm:p-8 md:p-10">
            <SectionHead eyebrow="14 / Who is Bless Kimbi">Your mentor</SectionHead>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <img
                src="/blesskimbi.png"
                alt="Bless Kimbi, web designer, developer, and mentor based in Buea, Cameroon"
                className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-border"
              />
              <div>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  I am <strong className="text-navy">Bless Kimbi</strong>, a web
                  designer and developer based in{" "}
                  <strong className="text-navy">Buea, Cameroon</strong>. Like
                  you, I started with curiosity and a lot of questions. There
                  were days I stared at code that refused to work and asked
                  myself if this was really for me. I kept going, one small
                  project at a time.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  Today I design and build websites for businesses across
                  Cameroon, Africa and beyond, including clients in the United
                  States. I hold a bachelor's degree in technology, I share tech
                  content as @blesskimbi on TikTok, Instagram and YouTube, and I
                  help run a tech community of more than 250 members.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed">
                  I'm telling you this so you know it is possible from right
                  where you are. You don't need to live in Silicon Valley. You
                  need a laptop, an internet connection, a clear plan, and
                  someone in your corner who has walked the road before you. That
                  is why I started mentoring.
                </p>
                <div className="flex flex-wrap gap-3 mt-5">
                  {[
                    "React & TypeScript",
                    "WordPress & Webflow",
                    "SEO & Web Performance",
                    "Freelancing",
                    "50+ Projects Delivered",
                  ].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-muted border border-border text-sm text-navy font-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <h3 className="font-display text-navy text-lg mt-10 mb-4">Why learn with me</h3>
            <ul className="space-y-3">
              {whyMe.map((item) => (
                <LeadBullet key={item.lead} {...item} />
              ))}
            </ul>
          </div>
        </section>

        {/* ── 15 The community ─────────────────────────────────────────────── */}
        <section id="community" className="max-w-6xl mx-auto px-6 mb-20 scroll-mt-28">
          <div className="max-w-3xl">
            <SectionHead eyebrow="15 / Free for everyone">Inside the WhatsApp community</SectionHead>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              The community is free and separate from any plan. No hidden fees,
              no paid tiers. Join it whether you are mentoring with me or working
              through the guide on your own.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="internal-card hover:border-primary/30 transition-colors duration-300">
                <Icon size={24} strokeWidth={1.5} className="text-navy mb-4" aria-hidden="true" />
                <h3 className="internal-card-title">{title}</h3>
                <p className="internal-card-text">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green px-8 py-4 text-base"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Join the WhatsApp community
            </a>
            <p className="text-muted-foreground font-body text-sm mt-4">
              Free · No sign-up form · Open now
            </p>
          </div>
        </section>

        {/* ── 16 Apply ─────────────────────────────────────────────────────── */}
        <section id="apply" className="max-w-4xl mx-auto px-6 mb-24 scroll-mt-28">
          <MentorshipApply eyebrow="16 / How to apply" />
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="max-w-3xl mx-auto px-6 mb-20">
          <h2 className="heading-serif text-2xl md:text-3xl text-center mb-10">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group internal-card !p-0 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none text-navy font-semibold font-body hover:text-primary transition-colors">
                  {q}
                  <span className="shrink-0 text-muted-foreground group-open:rotate-45 transition-transform duration-200 text-xl leading-none">+</span>
                </summary>
                <p className="px-6 pb-5 text-muted-foreground font-body leading-relaxed text-sm border-t border-border pt-4">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

      </main>
      <FloatingChat />
      <ScrollToTop />
    </div>
  </LenisSmoothScroll>
);

export default CommunityPage;
