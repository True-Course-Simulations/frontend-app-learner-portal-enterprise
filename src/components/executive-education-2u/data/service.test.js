import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';

import { checkoutExecutiveEducation2U } from './service';

const APP_CONFIG = {
  ECOMMERCE_BASE_URL: 'http://localhost:18130',
};

jest.mock('@edx/frontend-platform/config', () => ({
  ...jest.requireActual('@edx/frontend-platform/config'),
  getConfig: jest.fn(() => APP_CONFIG),
}));

jest.mock('@edx/frontend-platform/auth', () => ({
  ...jest.requireActual('@edx/frontend-platform/auth'),
  getAuthenticatedHttpClient: jest.fn(),
}));

describe('checkoutExecutiveEducation2U', () => {
  beforeEach(() => {
    APP_CONFIG.ECOMMERCE_BASE_URL = 'http://localhost:18130';
    jest.clearAllMocks();
  });

  it('throws if ECOMMERCE_BASE_URL is not configured', async () => {
    APP_CONFIG.ECOMMERCE_BASE_URL = undefined;

    await expect(checkoutExecutiveEducation2U()).rejects.toThrow('ECOMMERCE_BASE_URL is not configured.');
  });

  it('posts to ecommerce checkout endpoint when configured', async () => {
    const post = jest.fn().mockResolvedValue({ data: { ok: true } });
    getAuthenticatedHttpClient.mockReturnValue({ post });

    await checkoutExecutiveEducation2U({ sku: 'test-sku' });

    expect(post).toHaveBeenCalledWith(
      'http://localhost:18130/executive-education-2u/checkout/',
      { sku: 'test-sku' },
    );
  });
});
