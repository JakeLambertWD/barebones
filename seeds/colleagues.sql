-- Dataset for the "Colleague Directory" tech test.
-- Run it with: pnpm db:seed colleague-directory
--
-- WARNING: this replaces everything in the teams and colleagues tables.
-- 60 colleagues across 9 teams. Legal has nobody in it, on purpose.

BEGIN;

TRUNCATE colleagues, teams RESTART IDENTITY CASCADE;

INSERT INTO teams (name) VALUES
  ('Engineering'),
  ('Product'),
  ('Design'),
  ('People'),
  ('Sales'),
  ('Marketing'),
  ('Finance'),
  ('Customer Success'),
  ('Legal');

INSERT INTO colleagues (firstname, lastname, email, jobtitle, teamuid, startdate)
SELECT example.firstname, example.lastname, example.email, example.jobtitle, teams.uid, example.startdate::date
FROM (VALUES
  (1, 'Jake', 'Lambert', 'jake.lambert@brightwell.example', 'Senior Full Stack Engineer', 'Engineering', '2022-10-03'),
  (2, 'Jack', 'Djanogly', 'jack.djanogly@brightwell.example', 'Engineering Manager', 'Engineering', '2019-04-15'),
  (3, 'Chris', 'Davies', 'chris.davies@brightwell.example', 'Staff Engineer', 'Engineering', '2018-09-10'),
  (4, 'Priya', 'Shah', 'priya.shah@brightwell.example', 'Frontend Engineer', 'Engineering', '2023-02-06'),
  (5, 'Tomasz', 'Kowalski', 'tomasz.kowalski@brightwell.example', 'Backend Engineer', 'Engineering', '2021-07-19'),
  (6, 'Aisha', 'Bello', 'aisha.bello@brightwell.example', 'Platform Engineer', 'Engineering', '2024-01-08'),
  (7, 'Liam', 'O''Connor', 'liam.oconnor@brightwell.example', 'Junior Engineer', 'Engineering', '2025-09-01'),
  (8, 'Mei', 'Chen', 'mei.chen@brightwell.example', 'Senior Backend Engineer', 'Engineering', '2020-11-02'),
  (9, 'Daniel', 'Okafor', 'daniel.okafor@brightwell.example', 'Site Reliability Engineer', 'Engineering', '2022-03-14'),
  (10, 'Sophie', 'Turner-Hughes', 'sophie.turner-hughes@brightwell.example', 'QA Engineer', 'Engineering', '2023-06-26'),
  (11, 'Mateo', 'García', 'mateo.garcia@brightwell.example', 'Mobile Engineer', 'Engineering', '2024-05-13'),
  (12, 'Hannah', 'Brooks', 'hannah.brooks@brightwell.example', 'Frontend Engineer', 'Engineering', '2021-01-11'),
  (13, 'Arjun', 'Mehta', 'arjun.mehta@brightwell.example', 'Data Engineer', 'Engineering', '2022-08-22'),
  (14, 'Chloe', 'Davies', 'chloe.davies@brightwell.example', 'Graduate Engineer', 'Engineering', '2026-09-07'),
  (15, 'Rachel', 'Green', 'rachel.green@brightwell.example', 'Head of Product', 'Product', '2019-02-04'),
  (16, 'Samuel', 'Adeyemi', 'samuel.adeyemi@brightwell.example', 'Senior Product Manager', 'Product', '2021-05-17'),
  (17, 'Isla', 'MacDonald', 'isla.macdonald@brightwell.example', 'Product Manager', 'Product', '2023-03-20'),
  (18, 'Noah', 'Fischer', 'noah.fischer@brightwell.example', 'Product Analyst', 'Product', '2024-10-14'),
  (19, 'Zara', 'Ahmed', 'zara.ahmed@brightwell.example', 'Product Manager', 'Product', '2022-06-06'),
  (20, 'Oliver', 'Bennett', 'oliver.bennett@brightwell.example', 'Associate Product Manager', 'Product', '2025-02-03'),
  (21, 'Freya', 'Lindqvist', 'freya.lindqvist@brightwell.example', 'Lead Product Designer', 'Design', '2020-03-09'),
  (22, 'Kwame', 'Mensah', 'kwame.mensah@brightwell.example', 'Product Designer', 'Design', '2022-11-28'),
  (23, 'Léa', 'Dubois', 'lea.dubois@brightwell.example', 'UX Researcher', 'Design', '2023-09-04'),
  (24, 'Ethan', 'Clarke', 'ethan.clarke@brightwell.example', 'Content Designer', 'Design', '2024-04-02'),
  (25, 'Grace', 'Lambert', 'grace.lambert@brightwell.example', 'Product Designer', 'Design', '2025-06-16'),
  (26, 'Fatima', 'Rahman', 'fatima.rahman@brightwell.example', 'Head of People', 'People', '2019-08-12'),
  (27, 'George', 'Whitfield', 'george.whitfield@brightwell.example', 'People Partner', 'People', '2021-10-04'),
  (28, 'Niamh', 'Byrne', 'niamh.byrne@brightwell.example', 'Talent Acquisition Lead', 'People', '2022-01-17'),
  (29, 'Yusuf', 'Demir', 'yusuf.demir@brightwell.example', 'Recruiter', 'People', '2024-07-08'),
  (30, 'Emily', 'Watson', 'emily.watson@brightwell.example', 'People Operations Coordinator', 'People', '2025-11-03'),
  (31, 'James', 'Harrington', 'james.harrington@brightwell.example', 'Sales Director', 'Sales', '2018-11-05'),
  (32, 'Olivia', 'Martin', 'olivia.martin@brightwell.example', 'Account Executive', 'Sales', '2021-03-01'),
  (33, 'Kofi', 'Asante', 'kofi.asante@brightwell.example', 'Account Executive', 'Sales', '2022-09-12'),
  (34, 'Charlotte', 'Evans', 'charlotte.evans@brightwell.example', 'Sales Development Representative', 'Sales', '2024-02-19'),
  (35, 'Ravi', 'Patel', 'ravi.patel@brightwell.example', 'Senior Account Executive', 'Sales', '2020-06-15'),
  (36, 'Anna', 'Novak', 'anna.novak@brightwell.example', 'Sales Operations Manager', 'Sales', '2021-12-06'),
  (37, 'Jack', 'Robinson', 'jack.robinson@brightwell.example', 'Sales Development Representative', 'Sales', '2025-01-13'),
  (38, 'Siobhan', 'Kelly', 'siobhan.kelly@brightwell.example', 'Account Manager', 'Sales', '2023-04-24'),
  (39, 'Marcus', 'Johnson', 'marcus.johnson@brightwell.example', 'Partnerships Manager', 'Sales', '2022-05-09'),
  (40, 'Ella', 'Thompson', 'ella.thompson@brightwell.example', 'Head of Marketing', 'Marketing', '2020-01-20'),
  (41, 'Hugo', 'Laurent', 'hugo.laurent@brightwell.example', 'Content Marketing Manager', 'Marketing', '2022-02-28'),
  (42, 'Amara', 'Nwosu', 'amara.nwosu@brightwell.example', 'Brand Designer', 'Marketing', '2023-08-14'),
  (43, 'Ben', 'Carter', 'ben.carter@brightwell.example', 'Growth Marketer', 'Marketing', '2024-03-11'),
  (44, 'Lucy', 'Patel', 'lucy.patel@brightwell.example', 'Marketing Executive', 'Marketing', '2025-04-07'),
  (45, 'Diego', 'Fernández', 'diego.fernandez@brightwell.example', 'Product Marketing Manager', 'Marketing', '2021-09-27'),
  (46, 'Margaret', 'Ellis', 'margaret.ellis@brightwell.example', 'Finance Director', 'Finance', '2018-06-04'),
  (47, 'Imran', 'Hussain', 'imran.hussain@brightwell.example', 'Financial Controller', 'Finance', '2020-10-12'),
  (48, 'Katie', 'Morgan', 'katie.morgan@brightwell.example', 'Accountant', 'Finance', '2022-12-05'),
  (49, 'Wei', 'Zhang', 'wei.zhang@brightwell.example', 'FP&A Analyst', 'Finance', '2024-06-03'),
  (50, 'Tom', 'Price-Williams', 'tom.price-williams@brightwell.example', 'Accounts Assistant', 'Finance', '2025-08-18'),
  (51, 'Laura', 'Schmidt', 'laura.schmidt@brightwell.example', 'Head of Customer Success', 'Customer Success', '2019-07-01'),
  (52, 'Kieran', 'Doyle', 'kieran.doyle@brightwell.example', 'Customer Success Manager', 'Customer Success', '2021-04-12'),
  (53, 'Precious', 'Moyo', 'precious.moyo@brightwell.example', 'Customer Success Manager', 'Customer Success', '2022-07-25'),
  (54, 'Alex', 'Rivera', 'alex.rivera@brightwell.example', 'Support Engineer', 'Customer Success', '2023-01-09'),
  (55, 'Jess', 'D''Souza', 'jess.dsouza@brightwell.example', 'Support Specialist', 'Customer Success', '2023-10-16'),
  (56, 'Callum', 'Fraser', 'callum.fraser@brightwell.example', 'Support Specialist', 'Customer Success', '2024-08-27'),
  (57, 'Nadia', 'Haddad', 'nadia.haddad@brightwell.example', 'Onboarding Specialist', 'Customer Success', '2024-11-11'),
  (58, 'Owen', 'Jones', 'owen.jones@brightwell.example', 'Support Specialist', 'Customer Success', '2025-03-24'),
  (59, 'Maya', 'Kapoor', 'maya.kapoor@brightwell.example', 'Customer Success Manager', 'Customer Success', '2025-10-06'),
  (60, 'Sam', 'Okafor', 'sam.okafor@brightwell.example', 'Technical Account Manager', 'Customer Success', '2026-02-02')
) AS example (position, firstname, lastname, email, jobtitle, team, startdate)
JOIN teams ON teams.name = example.team
ORDER BY example.position;

COMMIT;