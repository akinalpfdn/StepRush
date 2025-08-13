import { Platform } from 'react-native';

export class PlatformService {
  static isIOS(): boolean {
    return Platform.OS === 'ios';
  }

  static isAndroid(): boolean {
    return Platform.OS === 'android';
  }

  static isWeb(): boolean {
    return Platform.OS === 'web';
  }

  static getPlatform(): 'ios' | 'android' | 'web' | 'windows' | 'macos' {
    return Platform.OS;
  }
}