INSERT INTO site_settings (key, value) VALUES
  ('about_mission', 'Our mission is to bridge the gap between cutting-edge solutions and real-world applications, creating sustainable value for our clients and communities worldwide.'),
  ('about_highlights', 'Global Reach & Local Expertise|Innovation-Driven Solutions|Sustainable Impact Focus')
ON CONFLICT (key) DO NOTHING;
