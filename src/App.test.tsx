import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';

const STORAGE_KEY = 'paul-portfolio-lang';

function renderWithBrowserLanguages(...languages: string[]) {
  vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(languages);
  render(<App />);
}

describe('language', () => {
  it.each([
    [['es-PE', 'en-US'], 'es'],
    [['en-US', 'es'], 'en'],
    [['pt-BR', 'es-ES'], 'es'],
    [['pt-BR'], 'en'],
  ])('with browser languages %j opens in %s', (languages, expected) => {
    renderWithBrowserLanguages(...languages);
    expect(document.documentElement.lang).toBe(expected);
  });

  it('prefers the saved choice over the browser language', () => {
    window.localStorage.setItem(STORAGE_KEY, 'es');
    renderWithBrowserLanguages('en-US');
    expect(document.documentElement.lang).toBe('es');
  });

  it('stores the language only when the visitor picks one', async () => {
    renderWithBrowserLanguages('es-PE');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en');
  });

  it('translates the skill tags', () => {
    renderWithBrowserLanguages('en-US');
    expect(screen.getByText('Agentic Workflows')).toBeTruthy();
    expect(screen.queryByText('Flujos Agénticos')).toBeNull();
  });
});

describe('accessibility', () => {
  it('exposes the animated titles as readable headings', () => {
    renderWithBrowserLanguages('es-PE');
    for (const name of ['Paul Cespedes', 'Más proyectos', 'Stack Técnico', 'Trayectoria']) {
      expect(screen.getByRole('heading', { name })).toBeTruthy();
    }
  });

  it('closes the mobile menu with Escape and returns focus to its button', async () => {
    renderWithBrowserLanguages('es-PE');
    const button = screen.getByRole('button', { name: 'Open navigation menu' });
    await userEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');

    await userEvent.keyboard('{Escape}');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });
});
