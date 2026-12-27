-- SEO fixes, December 2026: stale phone number and the contradictory price.
--
-- NOT YET APPLIED. Review, then run it in the Supabase SQL editor.
--
-- Why this is a migration and not a code change: posts/*.md in the repo is only
-- the build-time fallback. The live blog bodies come from the `posts` table, so
-- the six posts the audit flagged still served the old number even though every
-- file in the repo was corrected on 5 Dec 2026. Writes to this table fire the
-- Vercel deploy hook, so running this republishes the blog on its own.
--
-- Safe to run more than once: every statement is a literal replace, so a second
-- run finds nothing left to change.

begin;

-- 1. The old WhatsApp number, on six posts.
--
-- One occurrence each in: affordable-web-developer-cameroon-small-business,
-- best-web-design-services-businesses-africa-2026,
-- choose-a-web-design-agency-in-2026, why-your-business-needs-a-website-2026,
-- web-design-trends-africa-2026, web-design-agency-in-cameroon.
--
-- The stored links are also malformed — wa.me takes bare digits, and a "+" in
-- the path makes the link fail on some clients — so this corrects the format at
-- the same time, matching the https://wa.me/237670270529 used everywhere else.
update posts
   set content = replace(content, 'https://wa.me/+237675126845', 'https://wa.me/237670270529')
 where content like '%wa.me/+237675126845%';

update posts
   set faqs = replace(faqs::text, 'https://wa.me/+237675126845', 'https://wa.me/237670270529')::jsonb
 where faqs::text like '%wa.me/+237675126845%';

-- 1b. Any remaining wa.me link written with a leading "+". The six above are
--     the only ones in the table today and statement 1 fixes their format as
--     well as the number, but this catches a post written with the "+" later.
update posts
   set content = replace(content, 'https://wa.me/+237670270529', 'https://wa.me/237670270529')
 where content like '%wa.me/+237670270529%';

update posts
   set faqs = replace(faqs::text, 'https://wa.me/+237670270529', 'https://wa.me/237670270529')::jsonb
 where faqs::text like '%wa.me/+237670270529%';

-- 2. The 300,000 FCFA starting price, which contradicted the 150,000 FCFA the
--    city pages and the website-cost post both state. Confirmed with Bless on
--    27 Dec 2026: 150,000 FCFA is the real floor. The same edits are already in
--    posts/web-design-agency-in-cameroon.md.
update posts
   set faqs = replace(
         faqs::text,
         'Bless Kimbi offers mid-range professional pricing starting from 300,000 FCFA.',
         'Bless Kimbi''s pricing starts from 150,000 FCFA for a simple business site, around 400,000 FCFA for a fuller professional site with SEO, and around 1,200,000 FCFA for e-commerce.'
       )::jsonb
 where slug = 'web-design-agency-in-cameroon';

-- 3. The comparison table in the same post put Bless in a "Premium" column
--    opening at 300,000 FCFA — a claim his own floor contradicts.
update posts
   set content = replace(
         content,
         '| Service | Budget Option | Mid-Range | Premium (Bless Kimbi) |',
         '| Service | Budget Option | Mid-Range | Bless Kimbi |'
       )
 where slug = 'web-design-agency-in-cameroon';

update posts
   set content = replace(
         content,
         '| 5-Page Business Website | 100,000 to 200,000 FCFA | 250,000 to 450,000 FCFA | 300,000 to 500,000 FCFA |',
         '| 5-Page Business Website | 100,000 to 200,000 FCFA | 250,000 to 450,000 FCFA | From 150,000 FCFA |'
       )
 where slug = 'web-design-agency-in-cameroon';

update posts
   set content = replace(
         content,
         '| E-commerce Store | 300,000 to 500,000 FCFA | 500,000 to 900,000 FCFA | 600,000 to 1,200,000 FCFA |',
         '| E-commerce Store | 300,000 to 500,000 FCFA | 500,000 to 900,000 FCFA | From 1,200,000 FCFA |'
       )
 where slug = 'web-design-agency-in-cameroon';

update posts
   set content = replace(
         content,
         'than a professional 300,000 FCFA site would have.',
         'than a professional 150,000 FCFA site would have.'
       )
 where slug = 'web-design-agency-in-cameroon';

-- What should be left afterwards: nothing.
--   select slug from posts where content like '%675126845%' or faqs::text like '%675126845%';
--   select slug from posts where faqs::text like '%starting from 300,000 FCFA%';

commit;
