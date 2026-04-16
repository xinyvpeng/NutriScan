/**
 * NutriScan 通知服务
 * 处理每日提醒的本地通知调度
 */

import PushNotification from 'react-native-push-notification';
import type {
  PushNotificationPermissions,
  PushNotificationScheduleObject,
} from 'react-native-push-notification';
import { Platform, PermissionsAndroid } from 'react-native';

/**
 * 通知配置接口
 */
interface NotificationConfig {
  enabled: boolean;
  reminderTime: string; // 格式: "HH:mm"
  title?: string;
  message?: string;
  channelId?: string;
  channelName?: string;
}

/**
 * 默认通知配置
 */
const DEFAULT_CONFIG: NotificationConfig = {
  enabled: true,
  reminderTime: '19:00',
  title: '📱 NutriScan 提醒',
  message: '别忘了记录今天的饮食哦！',
  channelId: 'nutriscan-daily-reminder',
  channelName: '每日饮食提醒',
};

/**
 * 通知服务类
 */
class NotificationService {
  private static instance: NotificationService;
  private isInitialized = false;

  private constructor() {}

  /**
   * 获取通知服务单例
   */
  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * 初始化通知服务
   * 必须在应用启动时调用
   */
  public initialize(): void {
    if (this.isInitialized) {
      return;
    }

    try {
      // 配置推送通知
      PushNotification.configure({
        // 必须的回调，即使为空
        onNotification: notification => {
          console.log('通知接收:', notification);
          // 点击通知时的处理
          if (notification.userInteraction) {
            // 可以在这里处理通知点击后的导航
          }
        },
        // 请求权限的回调
        onRegister: token => {
          console.log('通知注册token:', token);
        },
        // 权限请求
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },
        // 弹窗权限
        popInitialNotification: true,
        // 请求权限
        requestPermissions: Platform.OS === 'ios',
      });

      // 创建通知通道 (Android)
      if (Platform.OS === 'android') {
        PushNotification.createChannel(
          {
            channelId: DEFAULT_CONFIG.channelId!,
            channelName: DEFAULT_CONFIG.channelName!,
            channelDescription: '每日饮食记录提醒',
            playSound: true,
            soundName: 'default',
            importance: 4, // IMPORTANCE_HIGH
            vibrate: true,
          },
          created => console.log(`通知通道创建 ${created ? '成功' : '失败'}`),
        );
      }

      this.isInitialized = true;
      console.log('通知服务初始化成功');
    } catch (error) {
      console.error('通知服务初始化失败:', error);
    }
  }

  /**
   * 检查通知权限
   */
  public async checkPermissions(): Promise<boolean> {
    return new Promise(resolve => {
      if (Platform.OS === 'android') {
        // Android上通常需要创建通道，权限在配置时请求
        resolve(true);
      } else {
        // iOS需要显式请求权限
        PushNotification.checkPermissions(
          (permissions: PushNotificationPermissions) => {
            const hasPermission =
              permissions.alert || permissions.badge || permissions.sound;
            resolve(hasPermission);
          },
        );
      }
    });
  }

  /**
   * 请求通知权限
   */
  public async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      // Android 13+ (API level 33) 需要动态请求通知权限
      if (Platform.Version >= 33) {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            {
              title: 'NutriScan 通知权限',
              message: 'NutriScan 需要通知权限来发送每日饮食提醒',
              buttonNeutral: '稍后询问',
              buttonNegative: '拒绝',
              buttonPositive: '允许',
            },
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        } catch (error) {
          console.error('Android 通知权限请求失败:', error);
          return false;
        }
      }
      // API level < 33，不需要动态权限
      return true;
    } else {
      try {
        const permissions = await PushNotification.requestPermissions();
        // requestPermissions may return void on some platforms
        if (!permissions) {
          return false;
        }
        const hasPermission =
          permissions.alert || permissions.badge || permissions.sound;
        return hasPermission;
      } catch (error) {
        console.error('请求通知权限失败:', error);
        return false;
      }
    }
  }

  /**
   * 解析时间字符串为Date对象
   * @param timeStr "HH:mm" 格式的时间字符串
   * @returns 包含今日该时间的Date对象
   */
  private parseTimeString(timeStr: string): Date {
    // 验证时间格式
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    let hours = 19;
    let minutes = 0;

    if (timeRegex.test(timeStr)) {
      const [parsedHours, parsedMinutes] = timeStr.split(':').map(Number);
      hours = parsedHours;
      minutes = parsedMinutes;
    } else {
      console.warn(`无效的时间格式: ${timeStr}, 使用默认时间 19:00`);
    }

    const now = new Date();
    const reminderDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes,
      0,
    );

    // 如果时间已过，则安排到明天
    if (reminderDate < now) {
      reminderDate.setDate(reminderDate.getDate() + 1);
    }

    return reminderDate;
  }

  /**
   * 调度每日提醒通知
   * @param config 通知配置
   */
  public async scheduleDailyReminder(
    config: NotificationConfig,
  ): Promise<void> {
    try {
      // 清除所有已有的通知
      this.cancelAllReminders();

      if (!config.enabled) {
        console.log('通知已禁用，不调度提醒');
        return;
      }

      // 解析提醒时间
      const reminderDate = this.parseTimeString(config.reminderTime);

      // 检查是否可以使用精确闹钟（Android 12+）
      let allowWhileIdle = false;
      if (Platform.OS === 'android') {
        // Android 12+ (API 31+) 需要使用精确闹钟权限才能使用 allowWhileIdle
        // 我们首先尝试使用 allowWhileIdle: true
        // 如果失败，错误处理逻辑会回退到 allowWhileIdle: false
        // 对于Android 12+，默认尝试使用allowWhileIdle
        const isAndroid12Plus = Platform.Version >= 31;
        allowWhileIdle = isAndroid12Plus;

        if (isAndroid12Plus) {
          console.log('Android 12+，尝试使用allowWhileIdle');
        } else {
          console.log('Android 11或以下，禁用allowWhileIdle');
        }
      }

      // 创建通知对象
      const notification: PushNotificationScheduleObject = {
        channelId: config.channelId || DEFAULT_CONFIG.channelId!,
        title: config.title || DEFAULT_CONFIG.title!,
        message: config.message || DEFAULT_CONFIG.message!,
        date: reminderDate,
        allowWhileIdle, // 根据权限状态设置
        repeatType: 'day', // 每日重复
        repeatTime: 24 * 60 * 60 * 1000, // 24小时重复（毫秒）
        soundName: 'default',
        vibrate: true,
        playSound: true,
        tag: 'nutriscan_daily_reminder',
        id: 1001, // 固定ID，便于管理
        userInfo: { type: 'daily_reminder' },
      };

      // 调度通知
      PushNotification.localNotificationSchedule(notification);
      console.log(
        `每日提醒已调度: ${
          config.reminderTime
        }, 下次提醒: ${reminderDate.toLocaleString()}, allowWhileIdle: ${allowWhileIdle}`,
      );
    } catch (error) {
      console.error('调度通知失败:', error);
      // 如果失败，尝试不使用allowWhileIdle重新调度
      const errorMessage =
        error instanceof Error ? error.message : String(error);

      // 检查是否是精确闹钟权限错误（可能包含各种错误消息）
      const isExactAlarmError =
        Platform.OS === 'android' &&
        (errorMessage.includes('SCHEDULE_EXACT_ALARM') ||
          errorMessage.includes('Exact alarm') ||
          errorMessage.includes('allowWhileIdle') ||
          errorMessage.includes('精确闹钟') ||
          errorMessage.includes('exact'));

      if (isExactAlarmError) {
        console.log('精确闹钟权限错误，尝试使用allowWhileIdle: false重新调度');
        try {
          const reminderDate = this.parseTimeString(config.reminderTime);
          const fallbackNotification: PushNotificationScheduleObject = {
            channelId: config.channelId || DEFAULT_CONFIG.channelId!,
            title: config.title || DEFAULT_CONFIG.title!,
            message: config.message || DEFAULT_CONFIG.message!,
            date: reminderDate,
            allowWhileIdle: false, // 强制禁用
            repeatType: 'day',
            repeatTime: 24 * 60 * 60 * 1000,
            soundName: 'default',
            vibrate: true,
            playSound: true,
            tag: 'nutriscan_daily_reminder_fallback',
            id: 1002,
            userInfo: { type: 'daily_reminder' },
          };
          PushNotification.localNotificationSchedule(fallbackNotification);
          console.log('使用allowWhileIdle: false重新调度成功');
        } catch (fallbackError) {
          console.error('重新调度通知失败:', fallbackError);
        }
      }
    }
  }

  /**
   * 立即发送测试通知
   */
  public sendTestNotification(): void {
    try {
      PushNotification.localNotification({
        channelId: DEFAULT_CONFIG.channelId!,
        title: 'NutriScan 测试通知',
        message: '这是一条测试通知，确认通知功能正常工作！',
        playSound: true,
        soundName: 'default',
        vibrate: true,
        tag: 'nutriscan_test',
        id: 9999,
      });
      console.log('测试通知已发送');
    } catch (error) {
      console.error('发送测试通知失败:', error);
    }
  }

  /**
   * 取消所有NutriScan提醒
   */
  public cancelAllReminders(): void {
    try {
      PushNotification.cancelAllLocalNotifications();
      console.log('所有提醒已取消');
    } catch (error) {
      console.error('取消提醒失败:', error);
    }
  }

  /**
   * 获取已调度的通知
   */
  public getScheduledNotifications(): Promise<any[]> {
    return new Promise(resolve => {
      PushNotification.getScheduledLocalNotifications(notifications => {
        resolve(notifications || []);
      });
    });
  }

  /**
   * 根据Redux设置更新通知调度
   * @param notificationsEnabled 是否启用通知
   * @param reminderTime 提醒时间字符串 (HH:mm)
   */
  public async updateFromSettings(
    notificationsEnabled: boolean,
    reminderTime: string,
  ): Promise<void> {
    // 如果启用通知，检查并请求权限
    if (notificationsEnabled) {
      const hasPermission = await this.checkPermissions();
      if (!hasPermission) {
        const permissionGranted = await this.requestPermissions();
        if (!permissionGranted) {
          console.warn('通知权限被拒绝，无法启用每日提醒');
          // 这里可以显示一个警告给用户
          // 注意：我们仍然创建配置，但enabled设为false，避免调度
          const config: NotificationConfig = {
            enabled: false,
            reminderTime,
            title: DEFAULT_CONFIG.title,
            message: DEFAULT_CONFIG.message,
            channelId: DEFAULT_CONFIG.channelId,
            channelName: DEFAULT_CONFIG.channelName,
          };
          await this.scheduleDailyReminder(config);
          return;
        }
      }
    }

    const config: NotificationConfig = {
      enabled: notificationsEnabled,
      reminderTime,
      title: DEFAULT_CONFIG.title,
      message: DEFAULT_CONFIG.message,
      channelId: DEFAULT_CONFIG.channelId,
      channelName: DEFAULT_CONFIG.channelName,
    };

    await this.scheduleDailyReminder(config);
  }
}

// 导出单例实例
export default NotificationService.getInstance();
