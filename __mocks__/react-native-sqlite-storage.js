export const enablePromise = jest.fn();
export const openDatabase = jest.fn(() => ({
  executeSql: jest.fn(),
  close: jest.fn(),
}));