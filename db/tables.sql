-- The tables of the workshop, as in schema.ts.
CREATE TABLE customers (id serial PRIMARY KEY, name text NOT NULL, email text NOT NULL);
CREATE TABLE bikes (id serial PRIMARY KEY, customer_id integer NOT NULL, brand text NOT NULL);
CREATE TABLE repairs (id serial PRIMARY KEY, bike_id integer NOT NULL, work text NOT NULL, status text NOT NULL);
CREATE TABLE invoices (id serial PRIMARY KEY, repair_id integer NOT NULL, cents integer NOT NULL, paid boolean NOT NULL);
CREATE TABLE mechanics (id serial PRIMARY KEY, email text NOT NULL, code text);
CREATE TABLE sessions (id text PRIMARY KEY, mechanic_id integer NOT NULL, ends_at timestamp NOT NULL);
