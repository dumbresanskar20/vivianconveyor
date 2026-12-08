import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { countryCodes } from '@/data/countryCodes';

/**
 * Phone field with a searchable country dropdown.
 * `countryIso` is the select value because dial codes are not unique
 * (US and Canada both use +1). `value` holds the national number only.
 */
const PhoneInput = ({
  countryIso,
  value,
  onCountryChange,
  onPhoneChange,
  selectClassName = '',
  inputClassName = '',
  placeholder = '98765 43210',
  required = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  const selected = countryCodes.find((c) => c.iso === countryIso) ?? countryCodes[0];

  const matches = countryCodes.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q) ||
      c.code.includes(q.replace(/^\+?/, '+'))
    );
  });

  useEffect(() => {
    if (!isOpen) return;
    searchRef.current?.focus();
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const selectCountry = (iso) => {
    onCountryChange(iso);
    setIsOpen(false);
    setQuery('');
  };

  const handlePhoneChange = (e) => {
    const next = e.target.value;
    if (!/^[0-9\-\s()]*$/.test(next)) return;
    onPhoneChange(next);
  };

  return (
    <div className="flex gap-2">
      <div className="relative" ref={containerRef}>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Country code: ${selected.name} ${selected.code}`}
          className={`flex items-center gap-1 whitespace-nowrap ${selectClassName}`}
        >
          <span>{selected.code}</span>
          <ChevronDown className="w-4 h-4 opacity-70" />
        </button>

        {isOpen && (
          <div className="absolute z-50 top-full left-0 mt-1 w-64 max-h-72 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl flex flex-col">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsOpen(false);
                    setQuery('');
                  }
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (matches[0]) selectCountry(matches[0].iso);
                  }
                }}
                placeholder="Search country"
                className="w-full bg-transparent text-popover-foreground placeholder-muted-foreground text-sm focus:outline-none"
              />
            </div>
            <ul role="listbox" className="overflow-y-auto">
              {matches.length === 0 ? (
                <li className="px-3 py-3 text-sm text-muted-foreground">No countries found</li>
              ) : (
                matches.map((country) => (
                  <li key={country.iso}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={country.iso === selected.iso}
                      onClick={() => selectCountry(country.iso)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-sm text-left transition-colors hover:bg-accent hover:text-accent-foreground ${
                        country.iso === selected.iso
                          ? 'bg-accent text-accent-foreground font-medium'
                          : 'text-popover-foreground'
                      }`}
                    >
                      <span className="truncate">{country.name}</span>
                      <span className="text-muted-foreground shrink-0">{country.code}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>

      <input
        type="tel"
        name="phone"
        value={value}
        onChange={handlePhoneChange}
        required={required}
        pattern="[0-9\-\s()]{6,15}"
        minLength="6"
        maxLength="15"
        placeholder={placeholder}
        title="Please enter a valid phone number (6-15 digits)"
        className={inputClassName}
      />
    </div>
  );
};

export const dialCodeFor = (iso) =>
  countryCodes.find((country) => country.iso === iso)?.code ?? '';

/** Country dial code appended to the national number, e.g. "+919876543210". */
export const fullPhoneNumber = (iso, phone) =>
  `${dialCodeFor(iso)}${String(phone).replace(/[^0-9]/g, '')}`;

export default PhoneInput;
