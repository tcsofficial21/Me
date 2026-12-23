import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { InteractiveTerminal } from './InteractiveTerminal';

describe('InteractiveTerminal', () => {
  const onChangeLang = vi.fn();
  const onCopyEmail = vi.fn();
  let input: HTMLInputElement;

  beforeEach(() => {
    onChangeLang.mockClear();
    onCopyEmail.mockClear();
    render(
      <InteractiveTerminal lang="en" onChangeLang={onChangeLang} onCopyEmail={onCopyEmail} />
    );
    input = screen.getByRole('textbox');
  });

  it('completes a partial command with Tab, then lets focus leave', async () => {
    await userEvent.type(input, 'sl');
    await userEvent.tab();
    expect(input.value).toBe('slimfile');
    expect(document.activeElement).toBe(input);

    await userEvent.tab();
    expect(document.activeElement).not.toBe(input);
  });

  it('does not trap keyboard focus when empty', async () => {
    await userEvent.click(input);
    await userEvent.tab();
    expect(document.activeElement).not.toBe(input);
  });

  it('does not capture Shift+Tab', async () => {
    await userEvent.type(input, 'sl');
    await userEvent.tab({ shift: true });
    expect(input.value).toBe('sl');
    expect(document.activeElement).not.toBe(input);
  });

  it('reports unknown commands', async () => {
    await userEvent.type(input, 'foo{Enter}');
    expect(screen.getByText(/foo: command not found/)).toBeTruthy();
  });

  it('lists every project', async () => {
    await userEvent.type(input, 'projects{Enter}');
    expect(screen.getByText(/SlimFile\s+NotePlus\s+Island Survival/)).toBeTruthy();
  });

  it('runs the lang and email commands', async () => {
    await userEvent.type(input, 'lang es{Enter}');
    expect(onChangeLang).toHaveBeenCalledWith('es');

    await userEvent.type(input, 'email{Enter}');
    expect(onCopyEmail).toHaveBeenCalledOnce();
  });

  it('recalls previous commands with the up arrow', async () => {
    await userEvent.type(input, 'skills{Enter}');
    await userEvent.type(input, '{ArrowUp}');
    expect(input.value).toBe('skills');
  });
});
