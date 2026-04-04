import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const DATABASE_NAME = 'nutriscan.db';

export interface FoodRecordDB {
  id?: number;
  user_id: number;
  food_name: string;
  category: string;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  meal_time: string;
  record_date: string;
  created_at: string;
}

class DatabaseService {
  private db: any = null;

  async initialize(): Promise<void> {
    if (this.db) return;

    this.db = await SQLite.openDatabase({
      name: DATABASE_NAME,
      location: 'default',
    });

    await this.createTables();
    await this.seedNutritionData();
  }

  private async createTables(): Promise<void> {
    const queries = [
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        age INTEGER,
        gender TEXT,
        height REAL,
        weight REAL,
        activity_level TEXT,
        goal TEXT,
        target_calories INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS food_records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        food_name TEXT NOT NULL,
        category TEXT,
        amount REAL,
        calories REAL,
        protein REAL,
        carbs REAL,
        fat REAL,
        meal_time TEXT,
        record_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )`,
      `CREATE TABLE IF NOT EXISTS food_nutrition (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        food_name TEXT UNIQUE NOT NULL,
        category TEXT,
        calories_per_100g REAL,
        protein_per_100g REAL,
        carbs_per_100g REAL,
        fat_per_100g REAL
      )`,
    ];

    for (const query of queries) {
      await this.db.executeSql(query);
    }
  }

  async addFoodRecord(record: Omit<FoodRecordDB, 'id' | 'created_at'>): Promise<number> {
    const result = await this.db.executeSql(
      `INSERT INTO food_records 
       (user_id, food_name, category, amount, calories, protein, carbs, fat, meal_time, record_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        record.user_id,
        record.food_name,
        record.category,
        record.amount,
        record.calories,
        record.protein,
        record.carbs,
        record.fat,
        record.meal_time,
        record.record_date,
      ]
    );
    return result[0].insertId;
  }

  async getFoodRecordsByDate(date: string): Promise<FoodRecordDB[]> {
    const result = await this.db.executeSql(
      'SELECT * FROM food_records WHERE record_date = ? ORDER BY meal_time, created_at',
      [date]
    );
    return result[0].rows.raw();
  }

  async getNutritionData(foodName: string): Promise<any> {
    const result = await this.db.executeSql(
      'SELECT * FROM food_nutrition WHERE food_name LIKE ?',
      [`%${foodName}%`]
    );
    return result[0].rows.raw()[0];
  }

  private async seedNutritionData(): Promise<void> {
    const check = await this.db.executeSql('SELECT COUNT(*) as count FROM food_nutrition');
    if (check[0].rows.raw()[0].count > 0) return;

    const foods = [
      ['米饭', 'grains', 130, 2.7, 28.2, 0.3],
      ['鸡胸肉', 'protein', 165, 31.0, 0.0, 3.6],
      ['鸡蛋', 'protein', 155, 13.0, 1.1, 11.0],
      ['牛奶', 'dairy', 42, 3.4, 5.0, 1.0],
      ['苹果', 'fruits', 52, 0.3, 14.0, 0.2],
      ['香蕉', 'fruits', 89, 1.1, 23.0, 0.3],
      ['西兰花', 'vegetables', 34, 2.8, 6.6, 0.4],
      ['面包', 'grains', 265, 9.0, 49.0, 3.2],
    ];

    for (const food of foods) {
      await this.db.executeSql(
        'INSERT OR IGNORE INTO food_nutrition (food_name, category, calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g) VALUES (?, ?, ?, ?, ?, ?)',
        food
      );
    }
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = null;
    }
  }
}

export default new DatabaseService();