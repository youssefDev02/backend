const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "ecommerce.db");
const db = new sqlite3.Database(dbPath);

const products = [
  { code: "HDPH001", name: "Wireless Headphones", description: "Premium noise-canceling wireless headphones with 30-hour battery", price: 199.99, image_url: "https://via.placeholder.com/250?text=Headphones" },
  { code: "SMWT001", name: "Smart Watch", description: "Advanced fitness tracking smartwatch with heart rate monitor", price: 299.99, image_url: "https://via.placeholder.com/250?text=SmartWatch" },
  { code: "CHGR001", name: "USB-C Charger", description: "Fast charging 65W USB-C charger compatible with all devices", price: 49.99, image_url: "https://via.placeholder.com/250?text=Charger" },
  { code: "SPKR001", name: "Portable Speaker", description: "Waterproof Bluetooth speaker with 360° sound and 12-hour battery", price: 129.99, image_url: "https://via.placeholder.com/250?text=Speaker" },
  { code: "STND001", name: "Phone Stand", description: "Adjustable phone stand for desk, made of aluminum alloy", price: 19.99, image_url: "https://via.placeholder.com/250?text=PhoneStand" },
  { code: "SCPRT001", name: "Screen Protector", description: "Tempered glass screen protector with easy installation", price: 9.99, image_url: "https://via.placeholder.com/250?text=ScreenProtector" },
  { code: "CSPH001", name: "Phone Case", description: "Durable protective case with shock absorption technology", price: 24.99, image_url: "https://via.placeholder.com/250?text=PhoneCase" },
  { code: "CBLO001", name: "Cable Organizer", description: "Cable management system to organize charging cables", price: 14.99, image_url: "https://via.placeholder.com/250?text=CableOrganizer" },
  { code: "KYBD001", name: "Keyboard", description: "Mechanical keyboard with RGB backlight and quiet switches", price: 89.99, image_url: "https://via.placeholder.com/250?text=Keyboard" },
  { code: "MOUS001", name: "Mouse", description: "Ergonomic wireless mouse with precision tracking", price: 39.99, image_url: "https://via.placeholder.com/250?text=Mouse" },
  { code: "WBCM001", name: "Webcam", description: "1080p HD webcam with auto-focus and built-in microphone", price: 59.99, image_url: "https://via.placeholder.com/250?text=Webcam" },
  { code: "LPST001", name: "Laptop Stand", description: "Adjustable aluminum laptop stand for better posture", price: 44.99, image_url: "https://via.placeholder.com/250?text=LaptopStand" },
  { code: "MNLB001", name: "Monitor Light Bar", description: "Auto-dimming monitor light bar that reduces eye strain", price: 69.99, image_url: "https://via.placeholder.com/250?text=MonitorLight" },
  { code: "USBH001", name: "USB Hub", description: "7-port USB 3.0 hub with fast data transfer", price: 34.99, image_url: "https://via.placeholder.com/250?text=USBHub" },
  { code: "ESSD001", name: "External SSD", description: "1TB portable SSD with USB-C, transfer speeds up to 1050MB/s", price: 149.99, image_url: "https://via.placeholder.com/250?text=ExternalSSD" },
  { code: "MCRD001", name: "Memory Card", description: "128GB microSD card with fast read/write speeds", price: 29.99, image_url: "https://via.placeholder.com/250?text=MemoryCard" },
  { code: "PBNK001", name: "Power Bank", description: "20000mAh power bank with fast charging support", price: 54.99, image_url: "https://via.placeholder.com/250?text=PowerBank" },
  { code: "MSPH001", name: "Gaming Mouse Pad", description: "Large gaming mouse pad with non-slip base", price: 29.99, image_url: "https://via.placeholder.com/250?text=MousePad" },
  { code: "DMLP001", name: "Desk Lamp", description: "LED desk lamp with adjustable brightness and color temperature", price: 79.99, image_url: "https://via.placeholder.com/250?text=DeskLamp" },
  { code: "PTRP001", name: "Phone Tripod", description: "Portable phone tripod with bluetooth remote control", price: 34.99, image_url: "https://via.placeholder.com/250?text=PhoneTripod" }
];

async function setupDatabase() {
  try {
    console.log("🔧 Setting up SQLite database...");

    // Create tables
    await new Promise((resolve, reject) => {
      db.serialize(() => {
        // Users table
        db.run(`
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => err ? reject(err) : null);

        // Products table
        db.run(`
          CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            image_url TEXT
          )
        `, (err) => err ? reject(err) : null);

        // Orders table
        db.run(`
          CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 1,
            shipping_address TEXT,
            shipping_city TEXT,
            shipping_zip TEXT,
            shipping_phone TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(product_id) REFERENCES products(id)
          )
        `, (err) => err ? reject(err) : null);

        // Cart table
        db.run(`
          CREATE TABLE IF NOT EXISTS cart (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(product_id) REFERENCES products(id),
            UNIQUE(user_id, product_id)
          )
        `, (err) => err ? reject(err) : resolve());
      });
    });

    console.log("✅ Tables created successfully!");

    // Check if products already exist
    const count = await new Promise((resolve, reject) => {
      db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
        if (err) reject(err);
        else resolve(row.count);
      });
    });

    if (count === 0) {
      console.log("📦 Adding 20 products to database...");

      for (const product of products) {
        await new Promise((resolve, reject) => {
          db.run(
            "INSERT INTO products (code, name, description, price, image_url) VALUES (?, ?, ?, ?, ?)",
            [product.code, product.name, product.description, product.price, product.image_url],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }

      console.log("✅ Successfully added 20 products!");
    } else {
      console.log(`⏭️  Database already has ${count} products, skipping seed...`);
    }

    console.log("\n✅ Database setup complete!");
    console.log("📁 Database file: ecommerce.db");
    process.exit(0);

  } catch (err) {
    console.error("❌ Database setup error:", err.message);
    process.exit(1);
  }
}

setupDatabase();
