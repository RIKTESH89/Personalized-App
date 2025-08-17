import { useState, useEffect } from 'react';
import stringsAlex from '../config/strings-new.json';
import stringsMaria from '../config/strings-maria.json';
import stringsDavid from '../config/strings-david.json';
import stringsSarah from '../config/strings-sarah.json';
import stringsJames from '../config/strings-james.json';
import stringsEmma from '../config/strings-emma.json';

interface StringsData {
  screens: {
    home: any;
    work: any;
    gym: any;
    shopping: any;
  };
  common: any;
  meta: any;
}

export interface User {
  id: string;
  name: string;
  data: StringsData;
}

const users: User[] = [
  { id: 'alex', name: 'Alex Rivera', data: stringsAlex as StringsData },
  { id: 'maria', name: 'Maria Gonzalez', data: stringsMaria as StringsData },
  { id: 'david', name: 'David Chen', data: stringsDavid as StringsData },
  { id: 'sarah', name: 'Sarah Johnson', data: stringsSarah as StringsData },
  { id: 'james', name: 'James Wilson', data: stringsJames as StringsData },
  { id: 'emma', name: 'Emma Thompson', data: stringsEmma as StringsData },
];

let currentUserId = 'alex';
let cachedStrings: StringsData | null = null;

export function useStrings() {
  const [strings, setStrings] = useState<StringsData | null>(cachedStrings);
  const [loading, setLoading] = useState(!cachedStrings);
  const [error, setError] = useState<string | null>(null);

  const loadStrings = async (userId?: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const targetUserId = userId || currentUserId;
      const user = users.find(u => u.id === targetUserId);
      
      if (!user) {
        throw new Error(`User ${targetUserId} not found`);
      }
      
      currentUserId = targetUserId;
      cachedStrings = user.data;
      setStrings(user.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load strings');
      // Fallback to basic strings
      const fallbackStrings = {
        screens: { home: {}, work: {}, gym: {}, shopping: {} },
        common: { navigation: { back: 'Back' } },
        meta: {}
      };
      setStrings(fallbackStrings);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cachedStrings) {
      return;
    }
    loadStrings();
  }, []);

  const switchUser = (userId: string) => {
    cachedStrings = null; // Clear cache to force reload
    loadStrings(userId);
  };

  // Helper function to get nested string values with fallback
  const getString = (path: string, fallback: string = '', params?: Record<string, any>): string => {
    if (!strings) return fallback;
    
    const keys = path.split('.');
    let value: any = strings;
    
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        return fallback;
      }
    }
    
    if (typeof value !== 'string') {
      return fallback;
    }

    // Simple parameter replacement
    if (params) {
      return Object.entries(params).reduce((text, [key, val]) => {
        return text.replace(`{${key}}`, String(val));
      }, value);
    }
    
    return value;
  };

  return {
    strings,
    loading,
    error,
    getString,
    switchUser,
    users,
    currentUserId,
    // Convenience methods for common paths
    getScreenString: (screen: string, path: string, fallback: string = '', params?: Record<string, any>) => 
      getString(`screens.${screen}.${path}`, fallback, params),
    getCommonString: (path: string, fallback: string = '') => 
      getString(`common.${path}`, fallback),
  };
}