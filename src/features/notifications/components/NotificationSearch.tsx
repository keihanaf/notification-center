import { useState } from 'react';
import type { ChangeEvent } from 'react';

interface NotificationSearchProps {
  onSearch: (query: string) => void;
}

export const NotificationSearch = ({ onSearch }: NotificationSearchProps) => {
  const [query, setQuery] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="form-control">
      <div className="input-group">
        <input
          type="text"
          placeholder="Search notifications..."
          className="input input-bordered w-full glass-card"
          value={query}
          onChange={handleChange}
        />
        {query && (
          <button className="btn btn-square btn-ghost" onClick={handleClear}>
            ✕
          </button>
        )}
        <button className="btn btn-square btn-primary">🔍</button>
      </div>
    </div>
  );
};
