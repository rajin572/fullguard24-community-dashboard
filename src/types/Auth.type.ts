/** user_type values allowed into the community dashboard. */
export type CommunityUserType = "community_admin" | "community_user";

export interface IJwtPayload {
    userId: string
    /** Role name from the backend, e.g. "Community", "President". */
    role: string
    userType: CommunityUserType
    permissions: string[]
    fullName: string
    /** Absolute URL as returned by the API. */
    profileImage: string | null
    email: string
    phone: string | null
    /**
     * Sent as `community_id` on GET calls. Comes from the login response
     * (`data.user.community_id`); null when the account has none.
     */
    communityId: number | null
}

export interface ILoginUserRole {
    id: number
    name: string
    permissions: string[]
    created_by: number | null
    created_at: string
    updated_at: string
}

export interface ILoginUser {
    id: number
    role_id: number
    created_by: number | null
    user_type: string
    first_name: string
    last_name: string
    email: string
    phone: string | null
    avatar: string | null
    status: string
    last_login_at: string | null
    created_at: string
    updated_at: string
    /** The user's community; sent for community_admin and community_user. */
    community_id?: number | null
    role: ILoginUserRole
}

export interface ILoginResponse {
    success: boolean
    status_code: number
    message: string
    data: {
        access_token: string
        refresh_token: string
        token_type: string
        /** Seconds. */
        expires_in: number
        user: ILoginUser
    }
}

/** GET /v1/auth/me — the fields we use. */
export interface IMeResponse {
    success: boolean
    status_code: number
    message: string
    data: ILoginUser & {
        community?: { id: number; user_id: number; name: string } | null
    }
}
