import DatabaseService from '../../src/services/database';

jest.mock('react-native-sqlite-storage', () => ({
  enablePromise: jest.fn(),
  openDatabase: jest.fn(() => ({
    executeSql: jest.fn(),
  })),
}));

describe('DatabaseService', () => {
  it('should initialize database', async () => {
    const mockExecuteSql = jest.fn().mockReturnValue([
      {
        rows: {
          raw: () => [{ count: 1 }]
        }
      }
    ]);
    require('react-native-sqlite-storage').openDatabase.mockReturnValue({
      executeSql: mockExecuteSql,
    });

    await DatabaseService.initialize();
    expect(mockExecuteSql).toHaveBeenCalled();
  });
});