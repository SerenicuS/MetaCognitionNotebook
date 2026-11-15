import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface SelectDropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectDropdownProps {
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  value: string;
  options: readonly SelectDropdownOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export function findNextEnabledIndex(
  options: readonly SelectDropdownOption[],
  startIndex: number,
  delta: 1 | -1
): number {
  const len = options.length;
  if (len === 0) return -1;
  for (let step = 1; step <= len; step += 1) {
    const idx = (startIndex + delta * step + len) % len;
    if (!options[idx]?.disabled) return idx;
  }
  return -1;
}

export function findBoundaryEnabledIndex(
  options: readonly SelectDropdownOption[],
  fromEnd: boolean
): number {
  if (options.length === 0) return -1;
  if (!fromEnd) {
    return options.findIndex(o => !o.disabled);
  }
  for (let i = options.length - 1; i >= 0; i -= 1) {
    if (!options[i]?.disabled) return i;
  }
  return -1;
}

export function findTypeAheadIndex(
  options: readonly SelectDropdownOption[],
  query: string,
  currentIndex: number
): number {
  const normalized = query.trim().toLowerCase();
  if (!normalized || options.length === 0) return -1;
  const start = currentIndex >= 0 ? currentIndex : 0;
  for (let offset = 0; offset < options.length; offset += 1) {
    const idx = (start + offset) % options.length;
    const opt = options[idx];
    if (opt && !opt.disabled && opt.label.toLowerCase().startsWith(normalized)) {
      return idx;
    }
  }
  return -1;
}

export const SelectDropdown: React.FC<SelectDropdownProps> = ({
  id,
  ariaLabel,
  ariaLabelledBy,
  value,
  options,
  onChange,
  disabled = false,
  placeholder = 'Select…',
  className,
}) => {
  const generatedId = useId();
  const triggerId = id || `select-dropdown-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;
  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = options.findIndex(o => o.value === value);
  const [activeIndex, setActiveIndex] = useState<number>(selectedIndex >= 0 ? selectedIndex : 0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const typeAheadRef = useRef<{ buffer: string; timer: ReturnType<typeof setTimeout> | null }>({
    buffer: '',
    timer: null,
  });

  useEffect(() => {
    if (!isOpen) {
      setActiveIndex(selectedIndex >= 0 ? selectedIndex : findBoundaryEnabledIndex(options, false));
    }
  }, [isOpen, selectedIndex, options]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (typeAheadRef.current.timer) {
        clearTimeout(typeAheadRef.current.timer);
      }
    };
  }, []);

  const commitIndex = useCallback(
    (idx: number) => {
      const opt = options[idx];
      if (!opt || opt.disabled) return;
      onChange(opt.value);
      setIsOpen(false);
      triggerRef.current?.focus();
    },
    [options, onChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (e.key) {
      case 'ArrowDown': {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setActiveIndex(selectedIndex >= 0 ? selectedIndex : findBoundaryEnabledIndex(options, false));
        } else {
          setActiveIndex(prev => findNextEnabledIndex(options, prev, 1));
        }
        return;
      }
      case 'ArrowUp': {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setActiveIndex(selectedIndex >= 0 ? selectedIndex : findBoundaryEnabledIndex(options, true));
        } else {
          setActiveIndex(prev => findNextEnabledIndex(options, prev, -1));
        }
        return;
      }
      case 'Home': {
        if (!isOpen) return;
        e.preventDefault();
        setActiveIndex(findBoundaryEnabledIndex(options, false));
        return;
      }
      case 'End': {
        if (!isOpen) return;
        e.preventDefault();
        setActiveIndex(findBoundaryEnabledIndex(options, true));
        return;
      }
      case 'Enter':
      case ' ': {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else if (activeIndex >= 0) {
          commitIndex(activeIndex);
        }
        return;
      }
      case 'Escape': {
        if (!isOpen) return;
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      case 'Tab': {
        if (isOpen) setIsOpen(false);
        return;
      }
      default: {
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          if (typeAheadRef.current.timer) {
            clearTimeout(typeAheadRef.current.timer);
          }
          const nextQuery = typeAheadRef.current.buffer + e.key;
          typeAheadRef.current.buffer = nextQuery;
          typeAheadRef.current.timer = setTimeout(() => {
            typeAheadRef.current.buffer = '';
          }, 500);

          const startFrom = isOpen ? activeIndex + 1 : Math.max(0, selectedIndex + 1);
          let match = findTypeAheadIndex(options, nextQuery, startFrom);
          if (match === -1 && nextQuery.length > 1) {
            typeAheadRef.current.buffer = e.key;
            match = findTypeAheadIndex(options, e.key, startFrom);
          }
          if (match >= 0) {
            if (!isOpen) {
              setIsOpen(true);
            }
            setActiveIndex(match);
          }
        }
      }
    }
  };

  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const activeOptionId =
    isOpen && activeIndex >= 0 ? `${triggerId}-option-${activeIndex}` : undefined;

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={activeOptionId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(prev => !prev)}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground text-left transition-colors',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span className={cn('truncate', !selectedOption && 'text-muted-foreground')}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 shrink-0 text-muted-foreground transition-transform',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={ariaLabelledBy || triggerId}
          className="absolute z-50 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border border-border bg-card text-foreground shadow-lg py-1"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.value}
                id={`${triggerId}-option-${idx}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={opt.disabled || undefined}
                onMouseEnter={() => !opt.disabled && setActiveIndex(idx)}
                onMouseDown={e => {
                  e.preventDefault();
                  commitIndex(idx);
                }}
                className={cn(
                  'flex items-center justify-between gap-2 px-3 py-2 text-sm cursor-pointer select-none',
                  isActive && 'bg-accent text-accent-foreground',
                  isSelected && !isActive && 'text-primary font-medium',
                  opt.disabled && 'opacity-40 cursor-not-allowed'
                )}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
