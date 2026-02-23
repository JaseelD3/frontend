export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/admin/auth/login',
    LOGOUT: '/admin/auth/logout',
  },
  USER: {
    ME: '/admin/me',
    AVATAR: '/admin/me/avatar',
    PROFILE: '/admin/me/profile',
  },
  ORGS: {
    LIST: '/admin/orgs',
    CREATE: '/admin/orgs',
    DETAILS: (orgId: string) => `/admin/orgs/${orgId}`,
    EDIT: (orgId: string) => `/admin/orgs/${orgId}`,
    ORG_USERS:(orgId:string) => `/admin/orgs/${orgId}/users`
  },
  USERS: {
    LIST: '/admin/users',
    CREATE: '/admin/users',
    UPDATE: (user_id: string) => `/admin/users/${user_id}`,
  },
  ADMIN: {
    LIST: '/admin/',
    CREATE: '/admin/',
  },

  SESSION: {
    GET: '/admin/auth/active-sessions',
    REVOKE: (session_id: string) => `/admin/auth/revoke-session/${session_id}`,
    REVOKE_ALL: '/admin/auth/revoke-sessions',
    REFRESH_TOKEN: '/admin/auth/refresh-token',
    LOGOUT: '/session/logout',
  },

  // Public endpoints
  PUBLIC: {
    METADATA_ORG_CREATE: '/public/metadata-org-create',
    // TRANSLATE: '/public/translate',
    // QUOTE_BY_TOKEN: (token: string) => `/public/quotes/${token}`,
    // QUOTE_RENDER_BY_TOKEN: (token: string) => `/public/quotes/${token}/render`,
    // INVOICE_BY_TOKEN: (token: string) => `/public/invoices/${token}`,
    // INVOICE_RENDER_BY_TOKEN: (token: string) =>
    //   `/public/invoices/${token}/render`,
  },

  VIEWS: {
    GET: '/admin/views',
    // VIEWS_DEFAULT: "/config/views/default",
    // VIEWS_FAVORITES: "/config/views/favorites",
    // VIEWS_CREATE: "/config/views/create",
    // VIEWS_UPDATE: "/config/views/update",
  },
}
