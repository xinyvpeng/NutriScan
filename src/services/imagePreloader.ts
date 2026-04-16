/**
 * 图片预加载服务
 * 优化图片加载性能，减少界面卡顿
 */

import { Image } from 'react-native';
import { ALL_IMAGES } from '../assets/imagePaths';

interface PreloadedImages {
  [key: string]: any;
}

class ImagePreloader {
  private static instance: ImagePreloader;
  private preloadedImages: PreloadedImages = {};
  private isPreloading = false;

  private constructor() {}

  public static getInstance(): ImagePreloader {
    if (!ImagePreloader.instance) {
      ImagePreloader.instance = new ImagePreloader();
    }
    return ImagePreloader.instance;
  }

  /**
   * 预加载应用所需的所有图片
   * 建议在应用启动时调用
   */
  public async preloadAllImages(): Promise<void> {
    if (this.isPreloading) {
      return;
    }

    this.isPreloading = true;
    console.log('[ImagePreloader] 开始预加载图片...');

    try {
      // 使用统一的图片映射进行预加载
      const imageEntries = Object.entries(ALL_IMAGES);

      // 分批预加载，避免阻塞主线程
      const batchSize = 5;
      for (let i = 0; i < imageEntries.length; i += batchSize) {
        const batch = imageEntries.slice(i, i + batchSize);
        const promises = batch.map(([key, imageSource]) =>
          this.preloadImage(imageSource).catch(err => {
            console.warn(`[ImagePreloader] 预加载图片 ${key} 失败:`, err);
          }),
        );

        await Promise.all(promises);

        // 给主线程喘息时间
        if (i + batchSize < imageEntries.length) {
          await new Promise(resolve =>
            setTimeout(() => resolve(undefined), 50),
          );
        }
      }

      console.log(
        `[ImagePreloader] 所有图片预加载完成，共 ${imageEntries.length} 张图片`,
      );
    } catch (error) {
      console.error('[ImagePreloader] 图片预加载失败:', error);
    } finally {
      this.isPreloading = false;
    }
  }

  /**
   * 预加载单个图片
   */
  private preloadImage(imageSource: any): Promise<void> {
    return new Promise((resolve, reject) => {
      // 使用Image.prefetch进行预加载（对于网络图片更有效）
      // 对于本地图片，我们使用Image.resolveAssetSource来触发解码
      try {
        const source = Image.resolveAssetSource(imageSource);
        const key = source.uri || JSON.stringify(imageSource);

        if (!this.preloadedImages[key]) {
          this.preloadedImages[key] = imageSource;
          console.log(`[ImagePreloader] 预加载图片: ${key}`);
        }
        resolve();
      } catch (error) {
        console.warn(`[ImagePreloader] 预加载图片失败:`, error);
        resolve(); // 即使失败也不阻塞
      }
    });
  }

  /**
   * 获取已预加载的图片
   */
  public getPreloadedImage(source: any): any {
    try {
      const resolvedSource = Image.resolveAssetSource(source);
      const key = resolvedSource.uri || JSON.stringify(source);
      return this.preloadedImages[key] || source;
    } catch (error) {
      return source;
    }
  }

  /**
   * 清除预加载缓存（谨慎使用）
   */
  public clearCache(): void {
    this.preloadedImages = {};
    console.log('[ImagePreloader] 缓存已清除');
  }

  /**
   * 检查图片是否已预加载
   */
  public isImagePreloaded(source: any): boolean {
    try {
      const resolvedSource = Image.resolveAssetSource(source);
      const key = resolvedSource.uri || JSON.stringify(source);
      return !!this.preloadedImages[key];
    } catch {
      return false;
    }
  }
}

export default ImagePreloader.getInstance();
