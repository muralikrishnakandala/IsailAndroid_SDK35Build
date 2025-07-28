import * as Assets from '../src/assets';

describe('Assets', () => {
  it('should export SAFE_IMG', () => {
    expect(Assets.SAFE_IMG).toBeDefined();
  });

  it('should export BACKGROUND_IMG', () => {
    expect(Assets.BACKGROUND_IMG).toBeDefined();
  });

  it('should export BUTTONBACK_IMG', () => {
    expect(Assets.BUTTONBACK_IMG).toBeDefined();
  });

  it('should export CENTERLOGO_IMG', () => {
    expect(Assets.CENTERLOGO_IMG).toBeDefined();
  });

  it('should export MASTERCARD_IMG', () => {
    expect(Assets.MASTERCARD_IMG).toBeDefined();
  });
});