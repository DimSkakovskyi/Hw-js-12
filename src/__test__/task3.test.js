import { describe, it, beforeEach, afterEach, expect, vi } from 'vitest';
import { setupEventDelegation } from '../main.js';

describe('setupEventDelegation', () => {
  let ul;

  beforeEach(() => {
    document.body.innerHTML = `
      <ul id="list">
        <li>Item 1</li>
        <li>  Item 2  </li>
      </ul>
    `;
    ul = document.getElementById('list');

    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('вішає обробник click на список', () => {
    const spy = vi.spyOn(ul, 'addEventListener');
    setupEventDelegation('ul');
    expect(spy).toHaveBeenCalledWith('click', expect.any(Function));
  });

  it('логує текст LI (із trim) при кліку по самому <li>', () => {
    setupEventDelegation('ul');

    const li = ul.querySelectorAll('li')[1];
    li.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(console.log).toHaveBeenCalledWith('Item clicked: Item 2');
  });

  it('НЕ логує, якщо клік поза <li> (наприклад, по <ul>)', () => {
    setupEventDelegation('ul');

    ul.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(console.log).not.toHaveBeenCalled();
  });
});
