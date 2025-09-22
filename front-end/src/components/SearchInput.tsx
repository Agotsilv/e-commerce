import { useEffect, useState } from 'react';
import { Input } from './Input';

type Props = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  debounceMs?: number;
};

export function SearchInput({ placeholder = 'Buscar...', value, onChange, debounceMs = 400 }: Props) {
  const [internal, setInternal] = useState(value || '');

  useEffect(() => {
    setInternal(value || '');
  }, [value]);

  useEffect(() => {
    const id = setTimeout(() => onChange?.(internal), debounceMs);
    return () => clearTimeout(id);
  }, [internal, debounceMs, onChange]);

  return (
    <Input
      placeholder={placeholder}
      value={internal}
      onChange={(e) => setInternal(e.target.value)}
    />
  );
}


