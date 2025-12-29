const { Pool } = require("pg");

// Connect to postgres default database to create our database
const adminPool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "postgres", // default postgres password
  database: "postgres",
  port: 5432,
});

async function setupDatabase() {
  let client;
  try {
    console.log("🔧 Starting database setup...");
    
    client = await adminPool.connect();
    
    // Create user
    try {
      await client.query(`CREATE USER user123 WITH PASSWORD 'password123';`);
      console.log("✅ Created user 'user123'");
    } catch (err) {
      if (err.message.includes("already exists")) {
        console.log("⏭️  User 'user123' already exists, skipping...");
      } else {
        throw err;
      }
    }

    // Create database
    try {
      await client.query(`CREATE DATABASE db123 OWNER user123;`);
      console.log("✅ Created database 'db123'");
    } catch (err) {
      if (err.message.includes("already exists")) {
        console.log("⏭️  Database 'db123' already exists, skipping...");
      } else {
        throw err;
      }
    }

    // Grant privileges
    try {
      await client.query(`GRANT ALL PRIVILEGES ON DATABASE db123 TO user123;`);
      console.log("✅ Granted privileges to user123");
    } catch (err) {
      console.log("⏭️  Privileges already granted or skipping...");
    }

    console.log("\n✅ Database setup complete!");
    console.log("📊 Database: db123");
    console.log("👤 User: user123");
    console.log("🔑 Password: password123");
    
  } catch (err) {
    console.error("❌ Database setup error:", err.message);
    console.log("\n⚠️  Make sure PostgreSQL is running!");
    console.log("💡 If you don't have PostgreSQL installed, please install it first from https://www.postgresql.org/download/");
    process.exit(1);
  } finally {
    if (client) client.release();
    await adminPool.end();
  }
}

setupDatabase();
