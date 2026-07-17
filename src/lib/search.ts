export function searchItems(query: string, items: string[]) {
  return items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
}
