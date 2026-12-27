-- Rewrite the mobile-network speed post's title, description and intro.
--
-- NOT YET APPLIED. Review, then run it in the Supabase SQL editor.
--
-- Search Console, 26 Sep to 25 Dec 2026: 120 impressions, average position
-- 9.9, zero clicks. The page ranks. Nobody picks it. Its result read "Fast
-- Websites on Cameroon Mobile Networks" — a topic, not a problem, and nothing
-- a worried business owner recognises as their own situation.
--
-- So the title and description now lead with the symptom they would actually
-- describe, and the opening paragraphs deliver what that promises. A better
-- title in front of an intro that answers a different question just moves the
-- bounce from the search results to the page.
--
-- The body below the intro is unchanged: it was already good, and it is why
-- the page ranks at all.
--
-- The same edits are already in posts/fast-website-cameroon-mobile-networks.md.
-- Safe to run more than once.

begin;

update posts
   set title = 'Why Your Website Is Slow on Mobile Data in Cameroon',
       seo_title = 'Why Your Website Is Slow on Mobile Data in Cameroon',
       excerpt = 'It loads instantly for you and crawls for your customer. Here is where the megabytes go, what to cut first, and how to test it on a real phone.',
       meta_description = 'Your site is fine on office wifi and slow on mobile data. Here is where the megabytes go, what to cut first, and how to test on a real phone.'
 where slug = 'fast-website-cameroon-mobile-networks';

-- The H1 and the three opening paragraphs, replaced as one block so the
-- statement either matches the stored text exactly or changes nothing.
update posts
   set content = replace(
         content,
'# How to Make a Website Fast on Cameroonian Mobile Networks

Most websites are tested on a laptop, on office wifi, by someone sitting next to the router. Most websites are then used on a mid range Android phone, on mobile data, by someone standing outside a shop deciding whether to bother.

Those are different products. A site that feels instant in the first situation can be unusable in the second, and the person who leaves does not send you an email explaining why.

Almost everything that makes a site slow here is something you can see and fix. Here is what to look at, in the order that pays.',
'# Why Your Website Is Slow on Mobile Data in Cameroon

Your website loads instantly when you check it. It loads instantly for your developer too. Then a customer standing outside your shop taps the link, waits, and closes it.

Nothing is broken, and the network is probably not the culprit either. You are testing on a laptop, on office wifi, next to the router. Your customer is on a mid range Android phone, on mobile data, inside a building, with somewhere else to be. Those are two different products, and only one of them is the one that earns you money.

The person who gives up does not email you to explain. They just stop being a customer, and you never find out it happened.

The useful part: almost everything making the page slow is something you can see, measure and fix, usually without rebuilding anything. Here is where the seconds actually go, in the order worth fixing them.'
       )
 where slug = 'fast-website-cameroon-mobile-networks';

-- Check afterwards: this should return one row whose content starts with the
-- new heading.
--   select left(content, 60) from posts
--    where slug = 'fast-website-cameroon-mobile-networks';

commit;
