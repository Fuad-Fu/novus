import { useState } from 'react';

let counter = 0;
export function useId(prefix = 'auth'): string {
  const [id] = useState(() => `${prefix}-${++counter}-${Date.now().toString(36)}`);
  return id;
}