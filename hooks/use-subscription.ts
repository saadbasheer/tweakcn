// Stub subscription hook for local development (unlimited usage)
export const SUBSCRIPTION_STATUS_QUERY_KEY = ["subscription-status"];

export function useSubscription() {
  return {
    subscriptionStatus: {
      isSubscribed: true,
      requestsUsed: 0,
      requestsRemaining: Infinity,
    },
    isPending: false,
  };
} 