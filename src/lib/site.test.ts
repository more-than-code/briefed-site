import { describe, expect, it } from 'vitest';
import { MAX_PROMPT_LENGTH, REGISTER_URL, promptTooLong, promptUrl } from './site';

describe('the job-ad box', () => {
  it('sends the whole text, whatever is in it', () => {
    const ad = 'Must have: Go & SQL, 100% remote #1 + 求人\n'.repeat(500) + 'Last line';
    const url = promptUrl(ad);
    expect(url.startsWith(`${REGISTER_URL}#prompt=`)).toBe(true);
    expect(new URLSearchParams(new URL(url).hash.slice(1)).get('prompt')).toBe(ad);
  });

  it('says so when a text is longer than the app takes', () => {
    expect(promptTooLong('x'.repeat(MAX_PROMPT_LENGTH) + '\n ')).toBeNull();
    expect(promptTooLong('x'.repeat(MAX_PROMPT_LENGTH + 1))).toBe(
      'This is 32,001 characters. Briefed takes up to 32,000 at a time. Shorten it to continue.'
    );
  });
});
