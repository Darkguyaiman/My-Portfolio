-- Client-focused homepage copy. Only replaces text that still matches an
-- earlier bundled default, so anything edited in the admin panel is kept.
UPDATE site_content
SET content_value = 'Hi, I''m'
WHERE content_key = 'heroTitlePrefix' AND content_value = 'Hellow, I''m';

UPDATE site_content
SET content_value = 'I build websites, custom business systems and automations for businesses, handling everything from the first idea to launch and support. Clients come to me when spreadsheets, paperwork or an outdated website are slowing them down.'
WHERE content_key = 'heroDescription' AND content_value IN (
  'I specialise in server-side development, that makes me more of a backend developer however I am proficient on the frontend as well such as making responsive UIs.',
  'I’m a full-stack and backend developer in Malaysia. I build web applications, business systems, and dashboards with TypeScript, Node.js, Express, Next.js, React, and MySQL.'
);

UPDATE site_content
SET content_value = 'Tell me what you need: a website, a system for your business, or automation for work your team does by hand. I''ll reply with a few questions, a timeline and a quote.'
WHERE content_key = 'contactText' AND content_value = 'I''m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.';
