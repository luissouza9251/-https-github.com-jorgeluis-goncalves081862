import { authService } from '../auth.service';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as any;

// Mock window.location
delete (window as any).location;
window.location = { href: '' } as any;

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('isAuthenticated', () => {
    it('should return false when no token exists', () => {
      localStorageMock.getItem.mockReturnValue(null);
      
      expect(authService.isAuthenticated()).toBe(false);
    });

    it('should return false when token is expired', () => {
      localStorageMock.getItem
        .mockReturnValueOnce('fake-token')
        .mockReturnValueOnce(String(Date.now() - 1000)); // Expired
      
      expect(authService.isAuthenticated()).toBe(false);
    });

    it('should return true when token is valid', () => {
      localStorageMock.getItem
        .mockReturnValueOnce('fake-token')
        .mockReturnValueOnce(String(Date.now() + 10000)); // Valid
      
      expect(authService.isAuthenticated()).toBe(true);
    });
  });

  describe('logout', () => {
    it('should remove all tokens from localStorage', () => {
      authService.logout();
      
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('accessToken');
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('refreshToken');
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('tokenExpiry');
    });
  });

  describe('isTokenExpiringSoon', () => {
    it('should return true when token expires in less than 5 minutes', () => {
      const fiveMinutes = 5 * 60 * 1000;
      const expiryTime = Date.now() + (fiveMinutes - 1000); // 4 minutes
      
      localStorageMock.getItem.mockReturnValue(String(expiryTime));
      
      expect(authService.isTokenExpiringSoon()).toBe(true);
    });

    it('should return false when token expires in more than 5 minutes', () => {
      const fiveMinutes = 5 * 60 * 1000;
      const expiryTime = Date.now() + (fiveMinutes + 1000); // 6 minutes
      
      localStorageMock.getItem.mockReturnValue(String(expiryTime));
      
      expect(authService.isTokenExpiringSoon()).toBe(false);
    });
  });
});