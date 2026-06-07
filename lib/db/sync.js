import pg from "pg";
const pool = new pg.Pool({connectionString: 'postgresql://postgres:radhika@localhost:5432/Soulmate'}); 
pool.query("INSERT INTO profiles (firebase_uid, display_name, gender, age, is_admin) VALUES ('axgXmznx5YbT2TDaOYrQ5HN', 'you', 'other', 18, false), ('LaJQMpWugIhEHSwfTxFoh9v', 'vishnun', 'other', 18, false) ON CONFLICT DO NOTHING;")
  .then(res => console.log('Inserted!', res.rowCount))
  .catch(console.error)
  .finally(() => pool.end());
