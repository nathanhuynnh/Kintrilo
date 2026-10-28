export const persistence = {
  read: () => window.localStorage.getItem('kintrilo.v1'),
  write: (value: string) => window.localStorage.setItem('kintrilo.v1', value),
};
