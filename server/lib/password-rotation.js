/** Routes allowed while a signed-in account is required to rotate its password. */
export function passwordRotationAllows(method, pathname) {
  return (method === 'GET' && pathname === '/api/bootstrap')
    || (method === 'DELETE' && pathname === '/api/session')
    || (method === 'POST' && pathname === '/api/account/password')
    || pathname.startsWith('/api/setup-token/');
}
