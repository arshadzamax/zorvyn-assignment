const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  console.log('[Seed] Seeding database...');

  try {
    // Create admin user
    const adminPassword = await bcrypt.hash('Admin@1234', 12);
    const analystPassword = await bcrypt.hash('Analyst@1234', 12);
    const viewerPassword = await bcrypt.hash('Viewer@1234', 12);

    const adminRes = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE SET role = EXCLUDED.role
       RETURNING id`,
      ['Admin User', 'admin@finance.com', adminPassword, 'admin']
    );

    const analystRes = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE SET role = EXCLUDED.role
       RETURNING id`,
      ['Analyst User', 'analyst@finance.com', analystPassword, 'analyst']
    );

    const viewerRes = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE SET role = EXCLUDED.role
       RETURNING id`,
      ['Viewer User', 'viewer@finance.com', viewerPassword, 'viewer']
    );

    const adminId = adminRes.rows[0].id;
    const analystId = analystRes.rows[0].id;
    const viewerId = viewerRes.rows[0].id;

    const now = new Date();

    const generateRecordsForUser = async (userId, salaryBase, rentBase) => {
      const records = [];
      for (let i = 0; i < 12; i++) {
        const month = new Date(now.getFullYear(), now.getMonth() - i, 15);

        // 2 income records per month
        records.push(['income', 'Salary', salaryBase, month]);
        records.push(['income', 'Freelance', Math.floor(Math.random() * (salaryBase/4)) + 1000, month]);

        // 4 expense records per month
        records.push(['expense', 'Rent', rentBase, month]);
        records.push(['expense', 'Groceries', Math.floor(Math.random() * 8000) + 3000, month]);
        records.push(['expense', 'Utilities', Math.floor(Math.random() * 3000) + 1000, month]);
        records.push(['expense', 'Entertainment', Math.floor(Math.random() * 5000) + 1000, month]);
        records.push(['expense', 'Transport', Math.floor(Math.random() * 3000) + 500, month]);
      }

      for (const [type, category, amount, date] of records) {
        await pool.query(
          `INSERT INTO financial_records (user_id, amount, type, category, date, notes)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [userId, amount, type, category, date, `Sample ${type} - ${category}`]
        );
      }
    };

    console.log('[Seed] Generating records for Admin...');
    await generateRecordsForUser(adminId, 85000, 25000);
    
    console.log('[Seed] Generating records for Analyst...');
    await generateRecordsForUser(analystId, 60000, 18000);
    
    console.log('[Seed] Generating records for Viewer...');
    await generateRecordsForUser(viewerId, 45000, 14000);

    console.log('[Seed] ✅ Seed complete.');
    console.log('[Seed] Demo credentials:');
    console.log('  Admin:   admin@finance.com    / Admin@1234');
    console.log('  Analyst: analyst@finance.com  / Analyst@1234');
    console.log('  Viewer:  viewer@finance.com   / Viewer@1234');
  } catch (err) {
    console.error('[Seed] ❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();
