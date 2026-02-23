export const queryKeys = {
  auth: {
    users: {
      me: ['auth', 'users', 'me'] as const,
      list: ['auth', 'users', 'list'] as const,
    },

    admins: {
      list: ['auth', 'admins', 'list'] as const,
      infinite: ['auth', 'admins', 'list', 'infinite'] as const,
      byId: (id: string) => ['auth', 'admins', id] as const,
    },
  },

  organizations: {
    list: ['organizations', 'list'] as const,
    infinite: ['organizations', 'list', 'infinite'] as const,
    details: ['organizations', 'details'],
    users: (orgId: string) => ['organizations', orgId, 'users'],
    byId: (id: string) => ['organizations', id] as const,
  },

  content: {
    list: ['content', 'list'] as const,
    byId: (id: string) => ['content', id] as const,
  },

  approvals: {
    pending: ['approvals', 'pending'] as const,
  },

  lov: {
    byCategory: (category: string) => ['lov', category] as const,
    master: {
      list: ['lov', 'master', 'list'] as const,
    },
  },

  credentials: {
    list: ['credentials', 'list'] as const,
  },

  accounts: {
    list: ['accounts', 'list'] as const,
  },

  views: {
    byTable: (table: string) => ['views', table] as const,
  },
} as const
