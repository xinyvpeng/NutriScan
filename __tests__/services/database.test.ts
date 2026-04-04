import DatabaseService, { mapFoodRecordToDB, mapFoodRecordFromDB, FoodRecordCamel } from '../../src/services/database';

jest.mock('react-native-sqlite-storage', () => ({
  enablePromise: jest.fn(),
  openDatabase: jest.fn(() => ({
    executeSql: jest.fn(),
  })),
}));

describe('DatabaseService', () => {
  let mockExecuteSql: jest.Mock;
  let mockOpenDatabase: jest.Mock;

  beforeEach(() => {
    mockExecuteSql = jest.fn();
    mockOpenDatabase = jest.fn(() => ({
      executeSql: mockExecuteSql,
      close: jest.fn(),
    }));
    require('react-native-sqlite-storage').openDatabase.mockImplementation(mockOpenDatabase);
  });

  afterEach(() => {
    jest.clearAllMocks();
    DatabaseService.close();
  });

  it('should initialize database', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      // Default success response for other queries (PRAGMA, CREATE TABLE, CREATE INDEX)
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    expect(mockOpenDatabase).toHaveBeenCalled();
    expect(mockExecuteSql).toHaveBeenCalled();
  });

  it('should enable foreign key constraints', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    expect(mockExecuteSql).toHaveBeenCalledWith('PRAGMA foreign_keys = ON;');
  });

  it('should add food record', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('INSERT INTO food_records')) {
        return Promise.resolve([{ insertId: 42, rows: { raw: () => [] } }]);
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    const record = {
      user_id: 1,
      food_name: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      meal_time: 'breakfast',
      record_date: '2023-10-05',
    };
    const id = await DatabaseService.addFoodRecord(record);
    expect(id).toBe(42);
    expect(mockExecuteSql).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO food_records'),
      [1, 'Apple', 'fruit', 150, 78, 0.5, 20, 0.3, 'breakfast', '2023-10-05']
    );
  });

  it('should get food records by date', async () => {
    const mockRecords = [
      {
        id: 1,
        user_id: 1,
        food_name: 'Apple',
        category: 'fruit',
        amount: 150,
        calories: 78,
        protein: 0.5,
        carbs: 20,
        fat: 0.3,
        meal_time: 'breakfast',
        record_date: '2023-10-05',
        created_at: '2023-10-05T08:00:00Z',
      },
    ];
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('SELECT * FROM food_records WHERE record_date')) {
        return Promise.resolve([{ rows: { raw: () => mockRecords } }]);
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    const records = await DatabaseService.getFoodRecordsByDate('2023-10-05');
    expect(records).toEqual(mockRecords);
    expect(mockExecuteSql).toHaveBeenCalledWith(
      'SELECT * FROM food_records WHERE record_date = ? ORDER BY meal_time, created_at',
      ['2023-10-05']
    );
  });

  it('should get nutrition data', async () => {
    const mockNutrition = {
      id: 1,
      food_name: 'Apple',
      category: 'fruit',
      calories_per_100g: 52,
      protein_per_100g: 0.3,
      carbs_per_100g: 14,
      fat_per_100g: 0.2,
    };
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('SELECT * FROM food_nutrition')) {
        return Promise.resolve([{ rows: { raw: () => [mockNutrition] } }]);
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    const nutrition = await DatabaseService.getNutritionData('Apple');
    expect(nutrition).toEqual(mockNutrition);
    expect(mockExecuteSql).toHaveBeenCalledWith(
      'SELECT * FROM food_nutrition WHERE food_name LIKE ?',
      ['%Apple%']
    );
  });

  it('should return null when nutrition data not found', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('SELECT * FROM food_nutrition')) {
        return Promise.resolve([{ rows: { raw: () => [] } }]);
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    const nutrition = await DatabaseService.getNutritionData('Unknown');
    expect(nutrition).toBeNull();
  });

  it('should seed nutrition data only when table empty', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return [
          {
            rows: {
              raw: () => [{ count: 0 }],
            },
          },
        ];
      }
      return [
        {
          rows: {
            raw: () => [],
          },
        },
      ];
    });

    await DatabaseService.initialize();
    expect(mockExecuteSql).toHaveBeenCalledWith(
      expect.stringContaining('INSERT OR IGNORE INTO food_nutrition'),
      expect.any(Array)
    );
  });

  it('should not seed nutrition data when table already has data', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return [
          {
            rows: {
              raw: () => [{ count: 5 }],
            },
          },
        ];
      }
      return [
        {
          rows: {
            raw: () => [],
          },
        },
      ];
    });

    await DatabaseService.initialize();
    const insertCalls = mockExecuteSql.mock.calls.filter((call: any[]) =>
      call[0].includes('INSERT OR IGNORE') && !call[0].includes('users')
    );
    expect(insertCalls.length).toBe(0);
  });

  it('should throw DatabaseError on initialization failure', async () => {
    mockExecuteSql.mockRejectedValue(new Error('SQL error'));
    await expect(DatabaseService.initialize()).rejects.toThrow('Failed to initialize database');
  });

  it('should throw DatabaseError on addFoodRecord failure', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('INSERT INTO food_records')) {
        return Promise.reject(new Error('Insert failed'));
      }
      // Default success response for other queries (PRAGMA, CREATE TABLE, CREATE INDEX)
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });
    await DatabaseService.initialize();
    const record = {
      user_id: 1,
      food_name: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      meal_time: 'breakfast',
      record_date: '2023-10-05',
    };
    await expect(DatabaseService.addFoodRecord(record)).rejects.toThrow('Failed to add food record');
  });

  it('should reject food record with non-existent user due to foreign key constraint', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      if (query.includes('INSERT INTO food_records')) {
        // Simulate foreign key constraint violation
        return Promise.reject(new Error('FOREIGN KEY constraint failed'));
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });
    await DatabaseService.initialize();
    const record = {
      user_id: 999, // non-existent user
      food_name: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      meal_time: 'breakfast',
      record_date: '2023-10-05',
    };
    await expect(DatabaseService.addFoodRecord(record)).rejects.toThrow('Failed to add food record');
  });

  it('should create default user on initialization', async () => {
    mockExecuteSql.mockImplementation((query: string) => {
      if (query.includes('SELECT COUNT(*)')) {
        return Promise.resolve([{ rows: { raw: () => [{ count: 1 }] } }]);
      }
      // Default success response for other queries
      return Promise.resolve([{ rows: { raw: () => [] } }]);
    });

    await DatabaseService.initialize();
    const userInsertCalls = mockExecuteSql.mock.calls.filter((call: any[]) =>
      call[0].includes('INSERT OR IGNORE') && call[0].includes('users')
    );
    expect(userInsertCalls.length).toBe(1);
  });
});

describe('DatabaseService mappers', () => {
  it('should map FoodRecordCamel to FoodRecordDB', () => {
    const camelRecord: FoodRecordCamel = {
      id: '1',
      userId: 2,
      foodName: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      mealTime: 'breakfast',
      recordDate: '2023-10-05',
    };
    const dbRecord = mapFoodRecordToDB(camelRecord);
    expect(dbRecord).toEqual({
      user_id: 2,
      food_name: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      meal_time: 'breakfast',
      record_date: '2023-10-05',
    });
  });

  it('should map FoodRecordDB to FoodRecordCamel', () => {
    const dbRecord = {
      id: 1,
      user_id: 2,
      food_name: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      meal_time: 'breakfast',
      record_date: '2023-10-05',
      created_at: '2023-10-05T08:00:00Z',
    };
    const camelRecord = mapFoodRecordFromDB(dbRecord);
    expect(camelRecord).toEqual({
      id: '1',
      userId: 2,
      foodName: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      mealTime: 'breakfast',
      recordDate: '2023-10-05',
    });
  });

  it('should default userId to 1 when not provided', () => {
    const camelRecord: FoodRecordCamel = {
      foodName: 'Apple',
      category: 'fruit',
      amount: 150,
      calories: 78,
      protein: 0.5,
      carbs: 20,
      fat: 0.3,
      mealTime: 'breakfast',
      recordDate: '2023-10-05',
    };
    const dbRecord = mapFoodRecordToDB(camelRecord);
    expect(dbRecord.user_id).toBe(1);
  });
});