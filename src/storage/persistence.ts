import Storage from 'expo-sqlite/kv-store';
export const persistence = {
  read: () => Storage.getItemSync('kintrilo.v1'),
  write: (value: string) => Storage.setItemSync('kintrilo.v1', value),
};
