import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// Initialize database
const init = async () => {
  await pool.query(`
    create table if not exists performances (
      id bigserial primary key,
      orchestra text not null,
      venue text not null,
      music jsonb not null,
      conductor text not null,
      soloist text,
      notes text,
      date date not null,
      created_at timestamptz not null default now()
    );
  `);
};

init().catch((err) => {
  console.error("DB init failed:", err);
});

// Get all performances
export const getAllPerformances = async () => {
  const { rows } = await pool.query(
    `select id, orchestra, venue, music, conductor, soloist, notes,
            to_char(date, 'YYYY-MM-DD') as date,
            created_at
     from performances
     order by date desc, id desc`
  );

  return rows.map((row) => ({
    ...row,
    music: typeof row.music === "string" ? JSON.parse(row.music) : row.music,
  }));
};

// Get single performance
export const getPerformanceById = async (id) => {
  const { rows } = await pool.query(
    `select id, orchestra, venue, music, conductor, soloist, notes,
            to_char(date, 'YYYY-MM-DD') as date,
            created_at
     from performances
     where id = $1`,
    [id]
  );

  if (rows.length === 0) return null;

  const row = rows[0];
  return {
    ...row,
    music: typeof row.music === "string" ? JSON.parse(row.music) : row.music,
  };
};

// Create performance
export const createPerformance = async (performance) => {
  const { orchestra, venue, music, conductor, soloist, notes, date } = performance;

  const { rows } = await pool.query(
    `insert into performances (orchestra, venue, music, conductor, soloist, notes, date)
     values ($1, $2, $3::jsonb, $4, $5, $6, $7::date)
     returning id`,
    [
      orchestra,
      venue,
      JSON.stringify(music),
      conductor,
      soloist ?? null,
      notes ?? null,
      date,
    ]
  );

  return { id: rows[0].id };
};

// Update performance
export const updatePerformance = async (id, performance) => {
  const { orchestra, venue, music, conductor, soloist, notes, date } = performance;

  const result = await pool.query(
    `update performances
     set orchestra = $1,
         venue = $2,
         music = $3::jsonb,
         conductor = $4,
         soloist = $5,
         notes = $6,
         date = $7::date
     where id = $8`,
    [
      orchestra,
      venue,
      JSON.stringify(music),
      conductor,
      soloist ?? null,
      notes ?? null,
      date,
      id,
    ]
  );

  return { changes: result.rowCount };
};

// Delete performance
export const deletePerformance = async (id) => {
  const result = await pool.query(`delete from performances where id = $1`, [id]);
  return { changes: result.rowCount };
};