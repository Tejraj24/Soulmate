import pg from "pg";

const url = "postgresql://postgres:postgres@localhost:5432/soulmate";

const pool = new pg.Pool({ connectionString: url });

async function sync() {
  try {
    await pool.query(`
      INSERT INTO profiles (firebase_uid, display_name, gender, age, is_admin) 
      VALUES 
      ('axgXmznx5YbT2TDaOYrQ5HN', 'you', 'other', 18, false), 
      ('LaJQMpWugIhEHSwfTxFoh9v', 'vishnun', 'other', 18, false) 
      ON CONFLICT DO NOTHING;
    `);
    console.log("Synced users!");
    process.exit(0);
  } catch(e) {
    console.error(e);
    process.exit(1);
  }
}
sync();
