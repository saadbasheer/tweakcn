// Stub guards for local development (always allow access)
export function useGuards() {
  return {
    checkValidSession: (...args: any[]) => true,
    checkValidSubscription: (...args: any[]) => true,
  };
}
