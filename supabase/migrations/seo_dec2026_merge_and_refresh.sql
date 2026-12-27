-- Merge one duplicate post, and refresh the website-cost guide for 2027.
--
-- NOT YET APPLIED. Review, then run it in the Supabase SQL editor.
--
-- Only ONE of the plan's three merges is here, on purpose. The other two
-- turned out to be merges between posts aimed at different countries, which
-- would have deleted pages rather than consolidated them:
--
--   choose-a-web-design-agency-in-2026   targets SOUTH AFRICA (32 mentions,
--     focus keyword "how to choose a web design agency in South Africa")
--   why-your-business-needs-a-website-2026  targets NIGERIA (48 mentions,
--     focus keyword "why your business needs a website in Nigeria 2026")
--
-- Folding the South African post into a Cameroonian one throws away its
-- targeting, and redirecting why-cameroonian-business-needs-website into the
-- Nigerian post would retire a Cameroon page in favour of a Nigeria one — the
-- wrong direction for a Buea business whose whole plan is Cameroon search.
-- Those two are waiting on a decision rather than being guessed at.
--
-- The merge below is the real duplicate: both posts are Cameroon, both are
-- about choosing who builds your site.
--
-- Running this republishes the blog through the Vercel deploy hook.
-- Safe to run more than once.

begin;

-- 1. Fold the two things how-to-choose-web-designer-cameroon covered that
--    web-design-agency-in-cameroon did not: calling references, and the
--    ownership checklist. Inserted above the portfolio section, matching
--    posts/web-design-agency-in-cameroon.md.
update posts
   set content = replace(
         content,
         '## Portfolio: Recent Work by Bless Kimbi',
'## Ask for References, and Actually Call Them

A confident agency or freelancer will have no problem putting you in touch with past clients. Ask for two or three, and then actually contact them. Four questions are enough:

- Was the project delivered on time and on budget?
- How was communication during the build?
- Did the website perform as expected after launch?
- Would they hire the same person again?

The last one tells you the most. People are polite about the first three.

## Make Sure You Own Everything After Launch

Once your website is built and paid for, all of this should be yours:

- The domain name, registered in your name or your company''s
- The hosting account
- All website files and code
- All content, images and branding

Some designers keep control of the domain or hosting as a way of locking clients in, so that leaving means starting again. It is not always malicious, and it is sometimes just how they have always worked, but the effect on you is the same. Make sure your contract says plainly that everything transfers to you on final payment, and that you can see the domain registered in your own name when the project ends.

## Portfolio: Recent Work by Bless Kimbi'
       )
 where slug = 'web-design-agency-in-cameroon'
   and content not like '%Ask for References, and Actually Call Them%';

-- 2. Retire the merged post. Setting status to 'draft' is what unpublishes it:
--    the public read policy is USING (status = 'published'), so it leaves the
--    site, the sitemap and the build without being deleted — the text is still
--    there if any of it is wanted back.
--
--    vercel.json 301-redirects /blog/how-to-choose-web-designer-cameroon to
--    the surviving post, and posts/how-to-choose-web-designer-cameroon.md is
--    removed so the build-time fallback cannot resurrect it.
update posts
   set status = 'draft'
 where slug = 'how-to-choose-web-designer-cameroon';

-- 3. The website-cost guide, refreshed for 2027. The 2025 slug stays: the
--    links and the ranking history pointing at it are worth more than a tidy
--    address, and the page now says so in its own opening line.
update posts
   set title = 'How Much Does a Website Cost in Cameroon in 2027?',
       seo_title = 'How Much Does a Website Cost in Cameroon in 2027?',
       excerpt = 'Quotes range from 50,000 to 5,000,000 FCFA for what sounds like the same thing. Here is every tier, what each one actually buys, and where my own prices sit. Reviewed for 2027.',
       meta_description = 'What a website really costs in Cameroon in 2027: every tier from a basic brochure site to full e-commerce, with real FCFA figures and what each buys.'
 where slug = 'website-cost-cameroon-2025';

update posts
   set content = replace(content,
         '# How Much Does a Website Cost in Cameroon in 2026?',
'# How Much Does a Website Cost in Cameroon in 2027?

*Reviewed and updated December 2026 for 2027 prices. The URL still says 2025 because the page has been here since then and the links pointing at it are worth more than a tidy address.*')
 where slug = 'website-cost-cameroon-2025'
   and content like '%# How Much Does a Website Cost in Cameroon in 2026?%';

update posts
   set content = replace(content,
         '## Website Pricing Tiers in Cameroon (2026)',
         '## Website Pricing Tiers in Cameroon (2027)')
 where slug = 'website-cost-cameroon-2025';

update posts
   set content = replace(content,
         'what drives website costs in 2026,',
         'what drives website costs in 2027,')
 where slug = 'website-cost-cameroon-2025';

-- Check afterwards:
--   select slug, status from posts where slug in
--     ('how-to-choose-web-designer-cameroon', 'web-design-agency-in-cameroon');
--   select left(content, 80) from posts where slug = 'website-cost-cameroon-2025';

commit;
