CREATE TABLE IF NOT EXISTS hero_slides (
  id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
  title TEXT,
  subtitle TEXT,
  image_url TEXT,
  video_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO hero_slides (title, subtitle, image_url, video_url, sort_order)
SELECT
  COALESCE((SELECT headline FROM website_pages WHERE slug = 'home'), 'Global|Solutions'),
  COALESCE((SELECT value FROM site_settings WHERE key = 'tagline'), 'We help organisations deliver complex work, and help people take up opportunities abroad.'),
  (SELECT value FROM site_settings WHERE key = 'hero_image_1'),
  (SELECT value FROM site_settings WHERE key = 'hero_video'),
  1
WHERE NOT EXISTS (SELECT 1 FROM hero_slides);

INSERT INTO hero_slides (title, subtitle, image_url, sort_order)
SELECT
  'Local offices.|International reach.',
  'Uganda, Burundi, Rwanda and a liaison desk in the Netherlands.',
  (SELECT value FROM site_settings WHERE key = 'hero_image_2'),
  2
WHERE (SELECT COUNT(*) FROM hero_slides) = 1;
