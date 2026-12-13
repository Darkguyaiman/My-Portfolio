-- Client-focused project descriptions. Each one is replaced only while its
-- text still matches the previous version, so edits made in the admin panel
-- are kept. Demo login details after "Email:" are left untouched.

UPDATE projects
SET description = CONCAT('A wedding invitation guests actually want to open. A wax-sealed envelope unfolds into a cinematic invitation with the programme, venue details, a photo gallery, music and an RSVP form, so the couple collects every reply in one place. Created for Backpack as a concept for Sabrina & Nigel, and works on phones and desktops. Built with Next.js and React. Demonstration concept.', SUBSTRING(description, 373+1))
WHERE project_name = 'Wedding Invitations'
  AND LEFT(description, 373) = 'An interactive wedding invitation concept for Sabrina & Nigel, created for Backpack. A wax-sealed envelope opens into a cinematic invitation with velvet curtains, a personal letter, the wedding programme, venue details, a photo gallery, background music, and an RSVP form. Built with Next.js and React, with responsive layouts for desktop and mobile. Demonstration concept.'
  AND (CHAR_LENGTH(description) = 373 OR TRIM(SUBSTRING(description, 373+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('One platform to run a multi-branch tuition centre. Management, staff, teachers, students and parents each get their own view of schedules, enrolments, attendance, invoices, payments, recurring billing, tutor payroll and reports, and real-time notifications replace manual follow-ups. Demo only, available for testing.', SUBSTRING(description, 276+1))
WHERE project_name = 'Tuition Management System'
  AND LEFT(description, 276) = 'A multi-branch tuition management platform for management, staff, teachers, students, and parents. Brings together scheduling, enrolments, attendance, invoices, payments, recurring billing, tutor payroll, reports, and real-time notifications. Demo only, available for testing.'
  AND (CHAR_LENGTH(description) = 276 OR TRIM(SUBSTRING(description, 276+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('A complete messaging app that shows what real-time features can look like in your product: direct and group chats, voice notes, shared media, communities, status updates, and voice and video calls, installable on phones as an app. Built with C#, ASP.NET Core, SignalR, MySQL and WebRTC. Demo only, available for testing; Google sign-in is required.', SUBSTRING(description, 298+1))
WHERE project_name = 'WhatsAppSharp'
  AND LEFT(description, 298) = 'A responsive C# messaging application with direct and group chats, voice notes, shared media, communities, status updates, and voice/video calls. Built with ASP.NET Core, Razor Pages, SignalR, MySQL, and WebRTC, with an installable PWA. Demo only, available for testing; Google sign-in is required.'
  AND (CHAR_LENGTH(description) = 298 OR TRIM(SUBSTRING(description, 298+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('A guided tool that takes a Node.js app from a bare server to live on Windows, Linux or macOS. It sets up Nginx, PM2, MySQL, the domain, HTTPS and Cloudflare Tunnel, runs verified database backups, keeps apps running after restarts, and sends a Telegram alert if something goes wrong.', SUBSTRING(description, 278+1))
WHERE project_name = 'NEEM Stack Setup'
  AND LEFT(description, 278) = 'An interactive terminal assistant for setting up and managing a Node.js server stack on Windows, Linux, and macOS. Guides Nginx, PM2, MySQL, domains, HTTPS, and Cloudflare Tunnel setup, with verified database backups, encrypted process persistence, and Telegram recovery alerts.'
  AND (CHAR_LENGTH(description) = 278 OR TRIM(SUBSTRING(description, 278+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Runs a multi-branch pharmacy from one system: stock across every branch, point of sale, online orders through a built-in shop, staff access by role, and sales reports for management. One place for the whole business instead of separate tools and spreadsheets.', SUBSTRING(description, 188+1))
WHERE project_name = 'Al-Osmani-Pharmacy-ERP-system'
  AND LEFT(description, 188) = 'A full-featured pharmacy ERP system built for multi-branch operations with integrated e-commerce, inventory tracking, POS, order management, role-based access control, and sales reporting.'
  AND (CHAR_LENGTH(description) = 188 OR TRIM(SUBSTRING(description, 188+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Gives a logistics and fulfilment business a clear view of every client. Activity, operational data and performance metrics sit in one dashboard instead of being pieced together from separate reports. Built with Node.js, Express, EJS and MySQL.', SUBSTRING(description, 231+1))
WHERE project_name = 'Logistics and Fulfilment Client Analytics Dashboard'
  AND LEFT(description, 231) = 'A comprehensive logistics and fulfilment client management application built with Node.js, Express, EJS, and MySQL, designed to track client activity, operational data, and performance metrics through an analytics-driven dashboard.'
  AND (CHAR_LENGTH(description) = 231 OR TRIM(SUBSTRING(description, 231+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Tuitix helps tuition centres manage classes, students and day-to-day admin in one place, through a fast, responsive web app built with Next.js.', SUBSTRING(description, 198+1))
WHERE project_name = 'Tuitix Tuition Management System'
  AND LEFT(description, 198) = 'Tuitix is a tuition management system built with Next.js, using a combination of server-side rendering (SSR) and client-side rendering (CSR) to deliver dynamic pages and interactive user interfaces.'
  AND (CHAR_LENGTH(description) = 198 OR TRIM(SUBSTRING(description, 198+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Rosterly replaces spreadsheet rosters with one place to plan schedules, organise shifts and track working time, on desktop or mobile.', SUBSTRING(description, 280+1))
WHERE project_name = 'Rosterly Time Management System'
  AND LEFT(description, 280) = 'Rosterly is a time management system developed as a server-rendered web application with dynamic scheduling, organized workflows, and interactive user interfaces, integrating backend logic and database-driven features to ensure efficient time tracking and a responsive experience.'
  AND (CHAR_LENGTH(description) = 280 OR TRIM(SUBSTRING(description, 280+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('An interactive 3D showcase for the MUST T-Shirt Design Competition that lets judges and visitors inspect each design properly: switch between male and female fits and front and back views, rotate and zoom, see the fabric move, and download renders and Blender files.', SUBSTRING(description, 237+1))
WHERE project_name = 'MUST T-Shirt Design Viewer'
  AND LEFT(description, 237) = 'An interactive 3D showcase for the MUST T-Shirt Design Competition. Explore male and female shirt fits, switch between front and back views, rotate and zoom the models, toggle fabric motion, and download renders and Blender source files.'
  AND (CHAR_LENGTH(description) = 237 OR TRIM(SUBSTRING(description, 237+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('The company website for Resonance: a fast, mobile-friendly site that presents the business clearly, with content served from a database so it can be updated without rebuilding the site.', SUBSTRING(description, 275+1))
WHERE project_name = 'Resonance Website'
  AND LEFT(description, 275) = 'A website for the company Resonance, developed as a server-rendered web application with dynamic content, structured routing, and interactive user interfaces, integrating backend logic and database-driven features for efficient data handling and a responsive user experience.'
  AND (CHAR_LENGTH(description) = 275 OR TRIM(SUBSTRING(description, 275+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('The website for Pain.com.my: a fast, mobile-friendly site that presents the business clearly, with content served from a database so it can be updated without rebuilding the site.', SUBSTRING(description, 272+1))
WHERE project_name = 'Pain.com.my'
  AND LEFT(description, 272) = 'A website for Pain.com.my, developed as a server-rendered web application with dynamic content, structured routing, and interactive user interfaces, integrating backend logic and database-driven features to deliver efficient data handling and a responsive user experience.'
  AND (CHAR_LENGTH(description) = 272 OR TRIM(SUBSTRING(description, 272+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('The official website for Backpack Tech Works. I took it from a simple first version to the current site at backpack2u.com, with fast pages that work well on phones.', SUBSTRING(description, 135+1))
WHERE project_name = 'Backpack-Website'
  AND LEFT(description, 135) = 'The official Backpack Tech Work website, built as a server-rendered web application with dynamic pages and interactive user interfaces.'
  AND (CHAR_LENGTH(description) = 135 OR TRIM(SUBSTRING(description, 135+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Makes a team''s Google Drive files easy to find. Staff organise, search and add remarks to files from one simple web page, with Google Sheets keeping the records.', SUBSTRING(description, 185+1))
WHERE project_name = 'Multimedia-Management-System'
  AND LEFT(description, 185) = 'A multimedia file management system that integrates with Google Drive and Google Sheets, allowing users to organize, search, and add remarks to files through a responsive web interface.'
  AND (CHAR_LENGTH(description) = 185 OR TRIM(SUBSTRING(description, 185+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Keeps track of credits for medical devices so nothing gets lost in spreadsheets. A simple web app built on Google Sheets and Google Apps Script, so the team works in tools it already has.', SUBSTRING(description, 123+1))
WHERE project_name = 'Credit-System'
  AND LEFT(description, 123) = 'A web-based credit management system for tracking medical device credits, built using Google Apps Script and Google Sheets.'
  AND (CHAR_LENGTH(description) = 123 OR TRIM(SUBSTRING(description, 123+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('A ready-made foundation for training and education platforms, so a course website can launch faster than building from zero.', SUBSTRING(description, 103+1))
WHERE project_name = 'LMS-Starter-Kit'
  AND LEFT(description, 103) = 'A learning management system starter kit intended as a foundation for training and education platforms.'
  AND (CHAR_LENGTH(description) = 103 OR TRIM(SUBSTRING(description, 103+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Staff submit expense claims online and everyone can see where each claim stands, instead of chasing paper forms.', SUBSTRING(description, 91+1))
WHERE project_name = 'Staf-Claim-System'
  AND LEFT(description, 91) = 'A staff claim and expense management system that simplifies claim submissions and tracking.'
  AND (CHAR_LENGTH(description) = 91 OR TRIM(SUBSTRING(description, 91+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Helps managers plan staff rosters and organise shifts in one place, instead of juggling spreadsheets and group messages.', SUBSTRING(description, 92+1))
WHERE project_name = 'Roster-System'
  AND LEFT(description, 92) = 'A staff roster management web application that simplifies scheduling and shift organization.'
  AND (CHAR_LENGTH(description) = 92 OR TRIM(SUBSTRING(description, 92+1)) LIKE 'Email:%');

UPDATE projects
SET description = CONCAT('Replaces paper consent forms. People acknowledge digitally, and every record is stored and easy to find later.', SUBSTRING(description, 80+1))
WHERE project_name = 'Consent-Forms'
  AND LEFT(description, 80) = 'A digital consent form system for collecting and managing user acknowledgements.'
  AND (CHAR_LENGTH(description) = 80 OR TRIM(SUBSTRING(description, 80+1)) LIKE 'Email:%');
