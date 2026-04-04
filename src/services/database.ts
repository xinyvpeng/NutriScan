import * as SQLite from 'react-native-sqlite-storage';
import type { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

class DatabaseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DatabaseError';
  }
}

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

export interface FoodNutritionDB {
  id?: number;
  food_name: string;
  category: string;
  calories_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
}

export interface UserDB {
  id?: number;
  name: string | null;
  age: number | null;
  gender: string | null;
  height: number | null;
  weight: number | null;
  activity_level: string | null;
  goal: string | null;
  target_calories: number | null;
  created_at: string;
}

export interface FoodRecordCamel {
  id?: string;
  userId?: number;
  foodName: string;
  category: string;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealTime: string;
  recordDate: string;
}

export function mapFoodRecordToDB(record: FoodRecordCamel): Omit<FoodRecordDB, 'id' | 'created_at'> {
  return {
    user_id: record.userId ?? 1,
    food_name: record.foodName,
    category: record.category,
    amount: record.amount,
    calories: record.calories,
    protein: record.protein,
    carbs: record.carbs,
    fat: record.fat,
    meal_time: record.mealTime,
    record_date: record.recordDate,
  };
}

export function mapFoodRecordFromDB(record: FoodRecordDB): FoodRecordCamel {
  return {
    id: record.id?.toString(),
    userId: record.user_id,
    foodName: record.food_name,
    category: record.category,
    amount: record.amount,
    calories: record.calories,
    protein: record.protein,
    carbs: record.carbs,
    fat: record.fat,
    mealTime: record.meal_time,
    recordDate: record.record_date,
  };
}

class DatabaseService {
  private db: SQLiteDatabase | null = null;

  async initialize(): Promise<void> {
    if (this.db) return;

    try {
      this.db = await SQLite.openDatabase({
        name: DATABASE_NAME,
        location: 'default',
      });
      const db = this.db;

      await db.executeSql('PRAGMA foreign_keys = ON;');

      await this.createTables();
      await this.ensureDefaultUser();
      await this.seedNutritionData();
    } catch (error) {
      throw new DatabaseError(`Failed to initialize database: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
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
      `CREATE INDEX IF NOT EXISTS idx_food_records_record_date ON food_records(record_date)`,
      `CREATE INDEX IF NOT EXISTS idx_food_records_meal_time ON food_records(meal_time)`,
    ];

    try {
      for (const query of queries) {
        await db.executeSql(query);
      }
    } catch (error) {
      throw new DatabaseError(`Failed to create tables: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async addFoodRecord(record: Omit<FoodRecordDB, 'id' | 'created_at'>): Promise<number> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql(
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
    } catch (error) {
      throw new DatabaseError(`Failed to add food record: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async getFoodRecordsByDate(date: string): Promise<FoodRecordDB[]> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql(
        'SELECT * FROM food_records WHERE record_date = ? ORDER BY meal_time, created_at',
        [date]
      );
      return result[0].rows.raw();
    } catch (error) {
      throw new DatabaseError(`Failed to get food records by date: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async getNutritionData(foodName: string): Promise<FoodNutritionDB | null> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql(
        'SELECT * FROM food_nutrition WHERE food_name LIKE ?',
        [`%${foodName}%`]
      );
      const row = result[0].rows.raw()[0];
      return row ? row : null;
    } catch (error) {
      throw new DatabaseError(`Failed to get nutrition data: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async seedNutritionData(): Promise<void> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const check = await db.executeSql('SELECT COUNT(*) as count FROM food_nutrition');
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
        await db.executeSql(
          'INSERT OR IGNORE INTO food_nutrition (food_name, category, calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g) VALUES (?, ?, ?, ?, ?, ?)',
          food
        );
      }
    } catch (error) {
      throw new DatabaseError(`Failed to seed nutrition data: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async ensureDefaultUser(): Promise<void> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      await db.executeSql(
        'INSERT OR IGNORE INTO users (id, name) VALUES (?, ?)',
        [1, 'Default User']
      );
    } catch (error) {
      throw new DatabaseError(`Failed to ensure default user: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async saveUserProfile(userData: any): Promise<number> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const checkResult = await db.executeSql('SELECT id FROM users LIMIT 1');
      
      if (checkResult[0].rows.length > 0) {
        const userId = checkResult[0].rows.item(0).id;
        await db.executeSql(
          `UPDATE users SET 
            name = ?, age = ?, gender = ?, height = ?, weight = ?, 
            activity_level = ?, goal = ?, target_calories = ?
           WHERE id = ?`,
          [
            userData.name,
            userData.age,
            userData.gender,
            userData.height,
            userData.weight,
            userData.activityLevel,
            userData.goal,
            userData.targetCalories,
            userId,
          ]
        );
        return userId;
      } else {
        const result = await db.executeSql(
          `INSERT INTO users 
           (name, age, gender, height, weight, activity_level, goal, target_calories)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            userData.name,
            userData.age,
            userData.gender,
            userData.height,
            userData.weight,
            userData.activityLevel,
            userData.goal,
            userData.targetCalories,
          ]
        );
        return result[0].insertId;
      }
    } catch (error) {
      throw new DatabaseError(`Failed to save user profile: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async getUserProfile(): Promise<UserDB | null> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql('SELECT * FROM users LIMIT 1');
      if (result[0].rows.length > 0) {
        return result[0].rows.item(0);
      }
      return null;
    } catch (error) {
      throw new DatabaseError(`Failed to get user profile: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async getAllFoodRecords(): Promise<FoodRecordDB[]> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql(
        'SELECT * FROM food_records ORDER BY record_date DESC, meal_time, created_at'
      );
      return result[0].rows.raw();
    } catch (error) {
      throw new DatabaseError(`Failed to get all food records: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async deleteAllData(): Promise<void> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      await db.executeSql('DELETE FROM food_records');
      await db.executeSql('DELETE FROM users');
    } catch (error) {
      throw new DatabaseError(`Failed to delete all data: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async exportData(): Promise<any> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    try {
      const user = await this.getUserProfile();
      const records = await this.getAllFoodRecords();
      const nutritionDatabase = await this.getNutritionDatabase();
      
      return {
        exportDate: new Date().toISOString(),
        user,
        foodRecords: records,
        nutritionDatabase,
      };
    } catch (error) {
      throw new DatabaseError(`Failed to export data: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async getNutritionDatabase(): Promise<FoodNutritionDB[]> {
    if (!this.db) throw new DatabaseError('Database not initialized');
    const db = this.db;
    try {
      const result = await db.executeSql('SELECT * FROM food_nutrition');
      return result[0].rows.raw();
    } catch (error) {
      throw new DatabaseError(`Failed to get nutrition database: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async close(): Promise<void> {
    if (this.db) {
      const db = this.db;
      await db.close();
      this.db = null;
    }
  }
}

export default new DatabaseService();