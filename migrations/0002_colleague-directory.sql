-- Up Migration
-- Dataset for the "Colleague Directory" tech test: adds teams and more detail to each colleague.
-- The new colleague columns allow NULL so rows that already exist keep working.
CREATE TABLE teams (
  uid integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

ALTER TABLE colleagues
  ADD COLUMN email text UNIQUE,
  ADD COLUMN jobtitle text,
  ADD COLUMN teamuid integer REFERENCES teams (uid) ON DELETE SET NULL,
  ADD COLUMN startdate date;

CREATE INDEX colleagues_teamuid_index ON colleagues (teamuid);

-- Down Migration
DROP INDEX colleagues_teamuid_index;

ALTER TABLE colleagues
  DROP COLUMN startdate,
  DROP COLUMN teamuid,
  DROP COLUMN jobtitle,
  DROP COLUMN email;

DROP TABLE teams;