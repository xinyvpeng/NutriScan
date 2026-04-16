const PushNotification = {
  configure: jest.fn(),
  createChannel: jest.fn((channelConfig, callback) => {
    callback && callback(true);
  }),
  localNotificationSchedule: jest.fn(),
  localNotification: jest.fn(),
  cancelAllLocalNotifications: jest.fn(),
  checkPermissions: jest.fn(callback =>
    callback({ alert: true, badge: true, sound: true }),
  ),
  requestPermissions: jest.fn(() =>
    Promise.resolve({ alert: true, badge: true, sound: true }),
  ),
  getScheduledLocalNotifications: jest.fn(callback => callback([])),
};

module.exports = PushNotification;
