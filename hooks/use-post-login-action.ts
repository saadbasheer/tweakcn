// Stub post-login action hook for local development
export function usePostLoginAction(actionType: string, callback: (payload?: any) => void) {
  // No-op in local development since there's no authentication
  return;
}

export function executePostLoginAction(action: any) {
  // No-op in local development
  return;
} 