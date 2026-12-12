import React, { useEffect, useRef, useState } from 'react';
import type { WheelPickerProps } from '../types';
import './style.css';

const WheelPicker: React.FC<WheelPickerProps> = ({
  items,
  label,
  onChange,
  visibleCount = 3,
  value,
  scrollContainerClassName,
  containerClassName,
  itemClassName,
  indicatorClassName,
  itemHeight = 40,
  indicatorBorderColor,
  indicatorBorderWidth
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const height = Number.isFinite(itemHeight) && itemHeight > 0 ? itemHeight : 40;
  const padding = Math.floor(visibleCount / 2);
  const [localIndex, setLocalIndex] = useState(0);
  const valueIndex = value === undefined ? localIndex : items.indexOf(value);
  const selectedIndex = Math.max(0, Math.min(items.length - 1, valueIndex));
  const lastReported = useRef(selectedIndex);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (!scroll || lastReported.current === selectedIndex &&
        Math.round(scroll.scrollTop / height) === selectedIndex) return;
    lastReported.current = selectedIndex;
    scroll.scrollTop = selectedIndex * height;
  }, [selectedIndex, height, items]);

  const select = (index: number, align: boolean) => {
    if (items.length === 0) return;
    const next = Math.max(0, Math.min(items.length - 1, index));
    if (align && scrollRef.current) scrollRef.current.scrollTop = next * height;
    if (lastReported.current === next) return;
    lastReported.current = next;
    if (value === undefined) setLocalIndex(next);
    onChange?.(items[next]);
  };

  return (
    <div
      className={`wd-wheel-picker-container ${containerClassName || ''}`}
      style={{ height: visibleCount * height }}
    >
      <div
        ref={scrollRef}
        role="spinbutton"
        aria-label={label}
        aria-valuemin={items.length ? 1 : undefined}
        aria-valuemax={items.length || undefined}
        aria-valuenow={items.length ? selectedIndex + 1 : undefined}
        aria-valuetext={items[selectedIndex]}
        aria-disabled={items.length === 0}
        tabIndex={items.length ? 0 : -1}
        onScroll={event => select(Math.round(event.currentTarget.scrollTop / height), false)}
        onKeyDown={event => {
          const targets: Record<string, number> = {
            ArrowUp: selectedIndex + 1,
            ArrowDown: selectedIndex - 1,
            Home: 0,
            End: items.length - 1
          };
          if (!Object.prototype.hasOwnProperty.call(targets, event.key)) return;
          event.preventDefault();
          select(targets[event.key], true);
        }}
        className={`wd-wheel-picker-scroll ${scrollContainerClassName || ''}`}
      >
        <div aria-hidden="true" style={{ height: padding * height }} />
        {items.map((item, index) => (
          <div
            key={item}
            aria-hidden="true"
            className={`wd-wheel-picker-item wd-wheel-picker-item-clickable ${index === selectedIndex
              ? 'wd-wheel-picker-item-selected'
              : 'wd-wheel-picker-item-unselected'} ${itemClassName || ''}`}
            style={{ height }}
            onClick={() => select(index, true)}
          >
            {item}
          </div>
        ))}
        <div aria-hidden="true" style={{ height: padding * height }} />
      </div>
      <div
        className={`wd-wheel-picker-indicator ${indicatorClassName || ''}`}
        style={{
          top: height * padding,
          height,
          borderColor: indicatorBorderColor,
          borderWidth: indicatorBorderWidth
        }}
      />
    </div>
  );
};

export default WheelPicker;
