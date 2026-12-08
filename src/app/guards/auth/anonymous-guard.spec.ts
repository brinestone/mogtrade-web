import { anonymousGuard } from './anonymous-guard';

describe('anonymousGuard', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', { getItem: vi.fn().mockReturnValue(null) });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('should be a function', () => {
    const guard = anonymousGuard('/console');
    expect(typeof guard).toBe('function');
  });
});