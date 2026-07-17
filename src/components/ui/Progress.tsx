export function Progress({ value = 0 }: { value?: number }) {
  return <progress value={value} max={100} />;
}
