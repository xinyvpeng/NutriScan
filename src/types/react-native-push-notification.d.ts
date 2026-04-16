/**
 * react-native-push-notification 类型声明
 * 临时解决类型问题，直到安装依赖并获取正确类型
 */

declare module 'react-native-push-notification' {
  export interface PushNotificationScheduleObject {
    channelId?: string;
    title: string;
    message: string;
    date: Date;
    allowWhileIdle?: boolean;
    repeatType?: 'minute' | 'hour' | 'day' | 'week';
    repeatTime?: number;
    soundName?: string;
    vibrate?: boolean;
    playSound?: boolean;
    tag?: string;
    id?: number;
    userInfo?: any;
    smallIcon?: string;
    largeIcon?: string;
    color?: string;
    group?: string;
    ongoing?: boolean;
    autoCancel?: boolean;
    bigText?: string;
    subText?: string;
    bigPictureUrl?: string;
    summaryText?: string;
    priority?: 'default' | 'high' | 'low' | 'max' | 'min';
    importance?: number;
    ignoreInForeground?: boolean;
    onlyAlertOnce?: boolean;
    ticker?: string;
    when?: number;
    usesChronometer?: boolean;
    timeoutAfter?: number;
    invokeApp?: boolean;
    actions?: string[];
  }

  export interface PushNotificationPermissions {
    alert: boolean;
    badge: boolean;
    sound: boolean;
  }

  export interface PushNotificationObject {
    foreground?: boolean;
    userInteraction?: boolean;
    message?: string;
    data?: any;
    [key: string]: any;
  }

  export interface PushNotificationToken {
    token: string;
    os: string;
  }

  export default class PushNotification {
    static configure(options: {
      onNotification: (notification: PushNotificationObject) => void;
      onRegister?: (token: PushNotificationToken) => void;
      onAction?: (notification: PushNotificationObject) => void;
      onRegistrationError?: (error: any) => void;
      permissions?: PushNotificationPermissions;
      popInitialNotification?: boolean;
      requestPermissions?: boolean;
    }): void;

    static createChannel(
      channel: {
        channelId: string;
        channelName: string;
        channelDescription?: string;
        playSound?: boolean;
        soundName?: string;
        importance?: number;
        vibrate?: boolean;
      },
      callback?: (created: boolean) => void,
    ): void;

    static deleteChannel(channelId: string): void;

    static localNotification(notification: PushNotificationObject): void;

    static localNotificationSchedule(
      notification: PushNotificationScheduleObject,
    ): void;

    static cancelLocalNotifications(details: {
      id?: string;
      tag?: string;
    }): void;

    static cancelAllLocalNotifications(): void;

    static getScheduledLocalNotifications(
      callback: (notifications: any[]) => void,
    ): void;

    static checkPermissions(
      callback: (permissions: PushNotificationPermissions) => void,
    ): void;

    static requestPermissions(
      permissions?: PushNotificationPermissions,
    ): Promise<PushNotificationPermissions> | void;

    static abandonPermissions(): void;

    static setApplicationIconBadgeNumber(number: number): void;

    static getApplicationIconBadgeNumber(
      callback: (count: number) => void,
    ): void;

    static popInitialNotification(
      callback: (notification: PushNotificationObject | null) => void,
    ): void;

    static getChannels(callback: (channels: any[]) => void): void;

    static channelExists(
      channelId: string,
      callback: (exists: boolean) => void,
    ): void;

    static channelBlocked(
      channelId: string,
      callback: (blocked: boolean) => void,
    ): void;
  }
}
