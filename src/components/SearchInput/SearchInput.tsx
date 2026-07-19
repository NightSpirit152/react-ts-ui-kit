import { Input } from "antd";
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";

export type TSearchInputProps = {
  placeholder?: string;
  delay?: number;
  onSearch: (value: string) => void;
};

/**
 * Поле поиска с задержкой (debounce): onSearch вызывается не на каждое
 * нажатие клавиши, а через `delay` мс после того, как пользователь остановился.
 */
export const SearchInput = ({
  placeholder = "Поиск...",
  delay = 400,
  onSearch,
}: TSearchInputProps) => {
  const [value, setValue] = useState("");
  const debouncedValue = useDebounce(value, delay);

  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue]);

  return (
    <Input.Search
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      allowClear
    />
  );
};
