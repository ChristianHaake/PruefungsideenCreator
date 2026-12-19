import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppearanceSwitch } from './AppearanceSwitch';

describe('AppearanceSwitch', () => {
  it('zeigt den aktiven Modus ueber aria-pressed und meldet die Wahl', () => {
    const onChange = vi.fn();
    render(
      <AppearanceSwitch
        mode="dark"
        onChange={onChange}
        groupLabel="Darstellung: Dunkel"
        lightLabel="Hell"
        darkLabel="Dunkel"
      />,
    );

    const group = screen.getByRole('group', { name: 'Darstellung: Dunkel' });
    const light = screen.getByRole('button', { name: 'Hell' });
    const dark = screen.getByRole('button', { name: 'Dunkel' });

    expect(group).toBeInTheDocument();
    expect(dark).toHaveAttribute('aria-pressed', 'true');
    expect(light).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(light);
    expect(onChange).toHaveBeenCalledWith('light');

    fireEvent.click(dark);
    expect(onChange).toHaveBeenCalledWith('dark');
  });
});
