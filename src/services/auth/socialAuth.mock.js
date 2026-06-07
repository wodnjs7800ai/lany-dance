import { mockUsers } from '../../data/mockUsers';

// Mock social login: returns the first matching user for the given provider.
// Replace with real OAuth code-exchange (handled by the backend) later.
export function mockSocialLogin(provider) {
  const user = mockUsers.find(
    (item) => item.provider === provider && item.role === 'user'
  );

  if (!user) {
    throw new Error(`${provider} mock user not found`);
  }

  return {
    accessToken: `mock-${provider}-access-token`,
    user,
  };
}
