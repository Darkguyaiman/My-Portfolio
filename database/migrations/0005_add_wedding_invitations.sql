-- Wedding invitation concept, verified against the public Backpack demo.
-- Safe to rerun; preserves existing project content and gallery images.
START TRANSACTION;

INSERT INTO projects (project_name, description, deployed_link, github_link, display_order)
SELECT 'Wedding Invitations', 'An interactive wedding invitation concept for Sabrina & Nigel, created for Backpack. A wax-sealed envelope opens into a cinematic invitation with velvet curtains, a personal letter, the wedding programme, venue details, a photo gallery, background music, and an RSVP form. Built with Next.js and React, with responsive layouts for desktop and mobile. Demonstration concept.', 'https://wedding-invitations.backpack2u.com/', NULL, 0
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE project_name = 'Wedding Invitations');

SET @wedding_project_id = (SELECT id FROM projects WHERE project_name = 'Wedding Invitations' LIMIT 1);

INSERT INTO project_technologies (project_id, technology, display_order)
SELECT @wedding_project_id, t.technology, t.display_order
FROM (
  SELECT 'Next.js' AS technology, 1 AS display_order
  UNION ALL SELECT 'React', 2
  UNION ALL SELECT 'JavaScript', 3
  UNION ALL SELECT 'HTML', 4
  UNION ALL SELECT 'CSS', 5
) t
WHERE NOT EXISTS (SELECT 1 FROM project_technologies pt WHERE pt.project_id = @wedding_project_id AND pt.technology = t.technology);

INSERT INTO project_images (project_id, image_path, display_order)
SELECT @wedding_project_id, i.image_path, i.display_order
FROM (
  SELECT 'projects/wedding-invitations-opening.webp' AS image_path, 1 AS display_order
  UNION ALL SELECT 'projects/wedding-invitations-cover.webp', 2
  UNION ALL SELECT 'projects/wedding-invitations-programme.webp', 3
  UNION ALL SELECT 'projects/wedding-invitations-mobile.webp', 4
) i
WHERE NOT EXISTS (SELECT 1 FROM project_images pi WHERE pi.project_id = @wedding_project_id AND pi.image_path = i.image_path);

COMMIT;
