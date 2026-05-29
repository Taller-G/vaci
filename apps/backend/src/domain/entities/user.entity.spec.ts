import { User } from './user.entity';
import { Email } from '../value-objects/email.value-object';
import { DomainValidationError } from '../exceptions/domain-validation.error';

describe('User Entity', () => {
  const validEmail = Email.create('alice@example.com');

  describe('create()', () => {
    it('creates a valid user', () => {
      const user = User.create({ email: validEmail, name: 'Alice Smith' });
      expect(user.name).toBe('Alice Smith');
      expect(user.email.value).toBe('alice@example.com');
      expect(user.id.value).toBeTruthy();
    });

    it('trims whitespace from name', () => {
      const user = User.create({ email: validEmail, name: '  Alice  ' });
      expect(user.name).toBe('Alice');
    });

    it('throws when name is too short', () => {
      expect(() => User.create({ email: validEmail, name: 'A' })).toThrow(
        DomainValidationError,
      );
    });

    it('throws when name exceeds max length', () => {
      expect(() => User.create({ email: validEmail, name: 'A'.repeat(101) })).toThrow(
        DomainValidationError,
      );
    });
  });

  describe('updateName()', () => {
    it('updates name and bumps updatedAt', () => {
      const user = User.create({ email: validEmail, name: 'Alice' });
      const before = user.updatedAt;
      user.updateName('Alice Updated');
      expect(user.name).toBe('Alice Updated');
      expect(user.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    });

    it('throws on invalid name update', () => {
      const user = User.create({ email: validEmail, name: 'Alice' });
      expect(() => user.updateName('')).toThrow(DomainValidationError);
    });
  });
});
