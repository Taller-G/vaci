import { Email } from './email.value-object';
import { DomainValidationError } from '../exceptions/domain-validation.error';

describe('Email Value Object', () => {
  it('creates a valid email and normalises to lowercase', () => {
    const email = Email.create('Alice@Example.COM');
    expect(email.value).toBe('alice@example.com');
  });

  it('two emails with same address are equal', () => {
    expect(Email.create('a@b.com').equals(Email.create('A@B.COM'))).toBe(true);
  });

  it('two emails with different addresses are not equal', () => {
    expect(Email.create('a@b.com').equals(Email.create('c@d.com'))).toBe(false);
  });

  it('throws on empty string', () => {
    expect(() => Email.create('')).toThrow(DomainValidationError);
  });

  it('throws on invalid format', () => {
    expect(() => Email.create('not-an-email')).toThrow(DomainValidationError);
  });
});
