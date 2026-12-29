// Stub auth client for local development (no authentication)
export const authClient = {
  useSession: () => ({ 
    data: null as null, 
    isPending: false 
  }),
  signIn: {
    social: () => Promise.resolve(),
  },
  signOut: () => Promise.resolve(),
};
