export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://ipl-bid-backend.vercel.app/api"

export const API_URLS = {
    auth : {
        signup : `${API_BASE_URL}/auth/signup`,
        login : `${API_BASE_URL}/auth/login`,
        logout : `${API_BASE_URL}/auth/logout`,
        me : `${API_BASE_URL}/auth/me`
    },
    players : {
        list : `${API_BASE_URL}/players`,
        meta : `${API_BASE_URL}/players/meta`,
        byId : (id) => `${API_BASE_URL}/players/${id}`
    },
    franchises : {
        list : `${API_BASE_URL}/franchises`,
        byId : (id) => `${API_BASE_URL}/franchises/${id}`
    },
    franchiseTeams : {
        list : `${API_BASE_URL}/teams`,
        byId : (id) => `${API_BASE_URL}/teams/${id}`
    }
}