-- Up Migration
CREATE TABLE colleagues (
  uid integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  firstname text NOT NULL,
  lastname text NOT NULL
);

-- Down Migration
DROP TABLE colleagues;
