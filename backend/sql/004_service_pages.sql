ALTER TABLE services ADD COLUMN IF NOT EXISTS headline TEXT;
ALTER TABLE services ADD COLUMN IF NOT EXISTS body TEXT;
ALTER TABLE services ADD COLUMN IF NOT EXISTS highlights TEXT;

UPDATE services
SET headline = COALESCE(NULLIF(headline, ''), name),
    body = COALESCE(NULLIF(body, ''), description),
    highlights = COALESCE(NULLIF(highlights, ''), 'Expert advisory|Practical delivery|Measurable outcomes')
WHERE headline IS NULL OR body IS NULL OR highlights IS NULL;
