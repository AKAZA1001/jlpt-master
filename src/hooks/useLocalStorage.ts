export function useLocalStorage(key: string, initialValue: string) {
  return [initialValue, (value: string) => console.log(key, value)] as const;
}
