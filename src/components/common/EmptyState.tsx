export function EmptyState({ message = 'No items found.' }: { message?: string }) {
  return <div className="p-4 text-gray-500">{message}</div>;
}
