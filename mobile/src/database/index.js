import { NativeModules } from 'react-native';
import { Database } from '@nozbe/watermelondb';
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';
import schema from './schema';
import User from './models/User';
import Analysis from './models/Analysis';
import Subscription from './models/Subscription';

/** Expo Go has no WMDatabaseBridge — use LokiJS (JS-only). Dev build uses SQLite. */
export const usesLokiAdapter = !NativeModules.WMDatabaseBridge;

function createAdapter() {
  if (usesLokiAdapter) {
    console.log('[database] LokiJS adapter (Expo Go compatible)');
    return new LokiJSAdapter({
      schema,
      useWebWorker: false,
      useIncrementalIndexedDB: true,
    });
  }

  // eslint-disable-next-line global-require
  const SQLiteAdapter = require('@nozbe/watermelondb/adapters/sqlite').default;
  console.log('[database] SQLite adapter (native dev build)');
  return new SQLiteAdapter({
    dbName: 'pronunciation_master',
    schema,
    jsi: false,
    onSetUpError: (error) => {
      console.error('WatermelonDB setup error:', error);
    },
  });
}

const database = new Database({
  adapter: createAdapter(),
  modelClasses: [User, Analysis, Subscription],
});

export default database;
