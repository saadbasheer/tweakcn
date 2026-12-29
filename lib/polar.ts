// Stub Polar client for local development
export const polar = {
  customers: {
    getExternal: () => Promise.resolve({ id: "stub-customer" }),
  },
  customerSessions: {
    create: () => Promise.resolve({ customerPortalUrl: "#" }),
  },
  checkouts: {
    create: () => Promise.resolve({ url: "#stub-checkout-url" }),
  },
};
