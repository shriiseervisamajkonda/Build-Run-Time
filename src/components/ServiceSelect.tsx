import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export interface ServiceOption {
  value: string;
  label: string;
}

interface ServiceSelectProps {
  id: string;
  value: string;
  options: ServiceOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  onChange: (value: string) => void;
}

export function ServiceSelect({
  id,
  value,
  options,
  placeholder = 'Select a service',
  disabled = false,
  invalid = false,
  onChange,
}: ServiceSelectProps) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const openMenu = () => {
    if (disabled) return;
    const currentIdx = options.findIndex((opt) => opt.value === value);
    setFocusedIndex(currentIdx >= 0 ? currentIdx : 0);
    setOpen(true);
  };

  const selectAt = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    if (event.key === 'Escape' || event.key === 'Tab') {
      setOpen(false);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setFocusedIndex((prev) => (prev + 1) % options.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setFocusedIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (focusedIndex >= 0) selectAt(focusedIndex);
    }
  };

  return (
    <div className="relative mt-2" ref={wrapperRef}>
      <input type="hidden" name="service" value={value} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-base font-normal transition focus-visible:outline-none ${
          invalid
            ? 'border-[#d64545] ring-2 ring-[#d64545]/15'
            : open
              ? 'border-[#0092a0] ring-3 ring-[#0092a0]/15'
              : 'border-[#cddbe8] hover:border-[#9eb9d1] focus:border-[#0092a0] focus:ring-3 focus:ring-[#0092a0]/15'
        }`}
      >
        <span className={selectedOption ? 'truncate font-medium text-[#081d3e]' : 'truncate text-[#728197]'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`shrink-0 text-[#52647d] transition-transform duration-200 ${open ? 'rotate-180 text-[#008694]' : ''}`}
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-activedescendant={focusedIndex >= 0 ? `${listId}-opt-${focusedIndex}` : undefined}
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-y-auto rounded-2xl border border-[#d7e5f0] bg-white p-1.5 shadow-[0_20px_48px_rgba(8,29,62,0.14)]"
        >
          {options.map((option, idx) => {
            const isSelected = option.value === value;
            const isFocused = idx === focusedIndex;
            return (
              <li
                key={option.value}
                id={`${listId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setFocusedIndex(idx)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectAt(idx);
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition ${
                  isSelected
                    ? 'bg-[#eefafb] font-semibold text-[#081d3e]'
                    : isFocused
                      ? 'bg-[#f4f8fb] text-[#081d3e]'
                      : 'font-normal text-[#2b405e]'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && <Check size={16} aria-hidden="true" className="shrink-0 text-[#008694]" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
