-- Example data. Only fills an empty table, so it's safe to run more than once.
INSERT INTO colleagues (firstname, lastname)
SELECT firstname, lastname
FROM (VALUES
  (1, 'Jake', 'Lambert'),
  (2, 'Jack', 'Djanogly'),
  (3, 'Chris', 'Davies')
) AS example (position, firstname, lastname)
WHERE NOT EXISTS (SELECT 1 FROM colleagues)
ORDER BY position;
