-- Invented data: no person and no address here is real.
INSERT INTO customers (name, email) VALUES
  ('Ada Example', 'ada@example.com'),
  ('Ben Example', 'ben@example.com'),
  ('Cleo Example', 'cleo@example.com');
INSERT INTO bikes (customer_id, brand) VALUES
  (1, 'Red city bike'), (1, 'Blue race bike'), (2, 'Green cargo bike'), (3, 'White folding bike');
INSERT INTO repairs (bike_id, work, status) VALUES
  (1, 'New brake pads', 'open'), (2, 'Repair the puncture', 'open'), (3, 'New chain', 'done'), (4, 'Set the gears', 'collected');
INSERT INTO invoices (repair_id, cents, paid) VALUES (3, 4500, false), (4, 4500, true);
INSERT INTO mechanics (email, code) VALUES ('mechanic@example.com', '123456');
