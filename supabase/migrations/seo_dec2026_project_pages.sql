-- Expand the eight strongest project pages.
--
-- NOT YET APPLIED. Review, then run in Supabase Dashboard -> SQL Editor.
--
-- The audit found 35 project pages carrying roughly 100 to 150 words each,
-- which is thin enough that Google has little reason to rank any of them and a
-- visitor has little reason to read one. These eight now carry 180 to 250
-- words apiece.
--
-- What is NOT in here, deliberately: no measured results, no client quotes, no
-- per-project technology claims. Every sentence below is traceable to what the
-- projects table already recorded, or to what the named features necessarily
-- imply. The client's problem and the outcome are the two things that would
-- make these genuinely strong, and they are the two things only Bless can
-- supply -- inventing them is exactly what would make a case study worthless.
--
-- full_description renders with whitespace-pre-wrap, so the blank lines below
-- come out as paragraph breaks. Markdown headings would render literally, so
-- there are none.
--
-- Running this fires the Vercel deploy hook. Safe to run more than once.

begin;

-- home237 (213 words)
update projects
   set full_description = $copy$Home237 is a rental marketplace for Cameroon, built around how renting here actually works rather than how rental sites work elsewhere.

The hard part of renting in Cameroon is not search, it is trust and payment. A renter does not know whether a listing is real until they have travelled to see it, and rent is settled in cash or over Mobile Money with no record either side can point to later. Those two problems shaped the whole product.

So listings are verified rather than simply posted, and a renter can schedule a visit from the listing instead of negotiating a time over the phone. Rent settles through Mobile Money, with a landlord's earnings visible down to the franc and withdrawable on demand — the point being that both sides can see the same numbers.

For landlords the pitch is distribution: list where renters are already looking, rather than hoping a sign on the gate reaches the right person.

The marketing site has a narrower job than the platform. It explains the three-move journey from search to keys, and pushes visitors into the app. It is deliberately not a second search interface, because a visitor who starts browsing on the website is a visitor who never installs the thing that does the work.$copy$
 where slug = 'home237';

-- smart-engineering (204 words)
update projects
   set full_description = $copy$Smart Engineering & Technologies handles structural construction, finishing and civil works out of Buea.

Construction sells differently from most things on the web. Nobody buys a building from a website. What the site has to do is get the firm onto a shortlist, and then survive the person who is checking whether it is real before they call — which in practice means a client's procurement officer, or someone who has been let down by a contractor before.

That is why the site leads with the project record. Recent work across active sites, a clear breakdown of what the firm actually does, and visible credentials for the lead engineer, because in engineering the qualification behind the name is part of the offer rather than a detail.

The quote path never scrolls out of reach. A contractor's enquiry often arrives at the end of a long evaluation, and making someone hunt for the form at that moment loses enquiries that were already won.

Contact details and opening hours sit in a top bar rather than on a contact page, since a construction client is as likely to call as to fill anything in. There is an EN/AR language switch for clients who work in Arabic.$copy$
 where slug = 'smart-engineering';

-- docley (201 words)
update projects
   set full_description = $copy$Docley is an AI academic editor, and its whole position rests on one distinction: it improves a student's own draft instead of generating an essay for them.

That distinction is the product, so it had to be the first thing the site establishes. A student arriving from a search for assignment help has usually seen several tools that write the essay outright, and the ones who do not want that need to know within a few seconds that this is something else.

The editor runs diagnostics on the work, shows what needs fixing and why — the "why" being the part that leaves the student able to do it themselves next time — and walks the assignment to submission-ready in three steps.

The product site demonstrates the editor in action rather than describing it. A tool whose value is what it does to a specific piece of text cannot be explained in a feature list; it has to be shown operating on something.

Around that sit pricing, a blog and sign-up. The blog matters more than it usually would for a product like this: students search for the problem long before they search for the category of tool that solves it.$copy$
 where slug = 'docley';

-- elorita-cosmetics (197 words)
update projects
   set full_description = $copy$Elorita Cosmetics is a cosmetics storefront built to be restocked and re-merchandised by the people who run it, not by a developer.

Cosmetics retail moves on seasons and launches. A store whose homepage needs a developer every time a promotion changes is a store that stops promoting things, so the catalogue is structured so seasonal offers can be swapped in without touching the layout. That decision does more for the business over a year than any single feature on the page.

The shopfront is arranged the way people actually browse beauty products: featured products for the things worth leading with, browsable collections for someone who knows what they are looking for, and a new arrivals rail for the regulars who have seen everything else.

Customer testimonials and a promotions section sit alongside them, because in cosmetics the social proof is part of the product information rather than a separate trust exercise.

Currency and language switch from the header. For a Cameroonian store selling to customers in more than one market, that is not a nice-to-have — a shopper who cannot see a price in a currency they think in will usually not convert it, they will leave.$copy$
 where slug = 'elorita-cosmetics';

-- new-havard-bilingual-school (202 words)
update projects
   set full_description = $copy$New Havard Bilingual Nursery & Primary School teaches in English and French from Mile 2, Limbe.

A school website has one audience and one season. The audience is a parent deciding where to send a child, and the season is the admissions cycle — which means the site's job is concentrated into a few weeks of the year and is almost entirely about reassurance and clarity.

So the current academic year is announced at the top, where a parent checking whether the school is open for applications will see it without scrolling or asking.

The nursery and primary sections are laid out class by class rather than as a general overview, because a parent is not evaluating the school in the abstract. They are asking what happens to a child of a specific age, in a specific class, next term.

Activities, a gallery, news and parent testimonials fill in the rest of the question a brochure cannot answer, which is what the place is actually like day to day. Recent news does a particular job here: it shows the school is active, which an undated site cannot.

Enrol Now stays visible throughout. During the admissions window, every page is an entry point.$copy$
 where slug = 'new-havard-bilingual-school';

-- kenya-gardens-landscaping (199 words)
update projects
   set full_description = $copy$Kenya Gardens designs and maintains outdoor spaces for residential and commercial clients across Kenya.

Landscaping is sold on evidence. A prospective client is not reading about technique, they are deciding whether this company can produce the thing they are imagining — which makes the site, in practice, a portfolio with a phone number attached.

The offer is split three ways: lawn care, garden design and installation, and irrigation and water features. The split matters because those are three different purchases. Lawn care is a recurring service someone commits to monthly; a design and installation is a one-off project with a real budget behind it. A visitor should be able to find their own situation rather than read a general services page and guess.

Behind that sits the evidence: a project gallery, client testimonials, and a live Instagram feed. The feed earns its place on a site like this — it is the one element that keeps proving the company is working this month, without anyone having to update the website.

Every section funnels to a single Get in Touch enquiry. For a service priced per site visit, the only sensible conversion is starting a conversation, not completing a transaction.$copy$
 where slug = 'kenya-gardens-landscaping';

-- futur-soccer-africa (189 words)
update projects
   set full_description = $copy$Futur Soccer Africa develops young footballers through structured training programmes, and its site is in French because its families are.

That is the first decision and it shapes everything after it. A bilingual site with a translate button would have signalled that French speakers are the secondary audience, which for this academy is backwards.

The site has to answer a parent's question rather than a player's. A teenager wants to know about the football; the person deciding is asking whether this is a serious institution, whether their child will be safe and looked after, and who is actually doing the coaching.

So it covers the academy's philosophy before its facilities, programmes graded by playing level so a family can place their own child, life at the academy in pictures, the facilities, and the coach behind the programme — named and present, because at this level the coach is the thing being chosen.

An upcoming match calendar keeps the site current, and player testimonials answer the question a brochure cannot: what the experience is like from inside it.

It ends in a single Rejoindre l'Académie call. One decision, one action.$copy$
 where slug = 'futur-soccer-africa';

-- ranklens (211 words)
update projects
   set full_description = $copy$RankLens writes SEO blog content aimed at ranking, and its site is a SaaS landing page doing the specific job a SaaS landing page has to do.

That job is narrower than it looks. A visitor arrives from a search or a link, has no relationship with the product, and will decide in well under a minute. The page has to answer four questions in order — what is this, how quickly do I get going, does it fit what I already use, and has anyone else trusted it — and then get out of the way.

So the structure follows that order rather than the order a founder would naturally explain the product in. What it does comes first. How fast you are running comes second, because for a writing tool the time-to-first-output is the real purchase decision. What it connects to comes third, since a tool that does not fit an existing workflow is a tool that gets abandoned in week two. Who already uses it comes fourth.

An FAQ catches the objections that would otherwise end the visit silently.

Get Started is repeated at every decision point, because a visitor who is convinced at the third section should not have to scroll back up to act on it.$copy$
 where slug = 'ranklens';

-- Check afterwards:
--   select slug, length(full_description) from projects
--    where slug in ('home237', 'smart-engineering', 'docley', 'elorita-cosmetics', 'new-havard-bilingual-school', 'kenya-gardens-landscaping', 'futur-soccer-africa', 'ranklens')
--    order by 2 desc;

commit;
