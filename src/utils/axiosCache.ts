import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

interface CacheEntry {
  data: any;
  timestamp: number;
}

/**
 * Simple in-memory cache for axios requests
 */
class AxiosCache {
  private cache: Map<string, CacheEntry> = new Map();
  private defaultTTL: number = 5 * 60 * 1000; // 5 minutes

  private generateCacheKey(config: AxiosRequestConfig): string {
    const { method = 'get', url = '', params = {} } = config;
    return `${method.toUpperCase()}:${url}:${JSON.stringify(params)}`;
  }

  get(config: AxiosRequestConfig, ttl?: number): any | null {
    const key = this.generateCacheKey(config);
    const entry = this.cache.get(key);

    if (!entry) return null;

    const maxAge = ttl || this.defaultTTL;
    const age = Date.now() - entry.timestamp;

    if (age > maxAge) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  set(config: AxiosRequestConfig, data: any): void {
    const key = this.generateCacheKey(config);
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  clear(): void {
    this.cache.clear();
  }

  clearPattern(pattern: RegExp): void {
    const keysToDelete: string[] = [];
    this.cache.forEach((_, key) => {
      if (pattern.test(key)) {
        keysToDelete.push(key);
      }
    });
    keysToDelete.forEach(key => this.cache.delete(key));
  }
}

/**
 * Create axios instance with caching
 */
export function createCachedAxiosInstance(baseConfig?: AxiosRequestConfig): AxiosInstance {
  const cache = new AxiosCache();
  const instance = axios.create(baseConfig);

  // Request interceptor for caching GET requests
  instance.interceptors.request.use(
    (config) => {
      // Only cache GET requests
      if (config.method?.toLowerCase() === 'get') {
        const cachedData = cache.get(config, config.headers?.['cache-ttl'] as number);
        if (cachedData) {
          // Return cached response
          return Promise.reject({
            config,
            request: {},
            response: {
              data: cachedData,
              status: 200,
              statusText: 'OK (cached)',
              headers: {},
              config,
            },
            isAxiosError: false,
            isCached: true,
            toJSON: () => ({}),
          });
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor for storing cache
  instance.interceptors.response.use(
    (response) => {
      // Cache successful GET requests
      if (response.config.method?.toLowerCase() === 'get' && response.status === 200) {
        cache.set(response.config, response.data);
      }
      return response;
    },
    (error) => {
      // Handle cached responses
      if (error.isCached) {
        return Promise.resolve(error.response);
      }
      return Promise.reject(error);
    }
  );

  // Add cache control methods to instance
  (instance as any).clearCache = () => cache.clear();
  (instance as any).clearCachePattern = (pattern: RegExp) => cache.clearPattern(pattern);

  return instance;
}

/**
 * Default cached axios instance
 */
export const cachedAxios = createCachedAxiosInstance({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

