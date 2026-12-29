import {
  IApiResponse,
  IGetRoleUsersArgs,
  ILaravelPage,
  IRole,
  IRoleUser,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface IMutationResponse {
  success: boolean;
  message: string;
}

const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST /v1/communities/:id — form-data: admin_first_name, admin_last_name, admin_phone,
    // community_name, legal_entity_name, classification_type, parish, city, street_address,
    // official_email, office_phone, phases[], _method=PUT. The data shows via /auth/me (data.community).
    updateCommunity: builder.mutation<IMutationResponse, { params: { id: number }; body: FormData }>({
      query: ({ params, body }) => ({
        url: `/v1/communities/${params.id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),

    // GET /v1/roles — roles the signed-in community admin created (not paginated).
    getRoles: builder.query<IApiResponse<IRole[]>, void>({
      query: () => ({
        url: "/v1/roles",
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    // GET /v1/roles/:id
    getRoleDetails: builder.query<IApiResponse<IRole>, number>({
      query: (id) => ({
        url: `/v1/roles/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    // POST /v1/roles — form-data: name, permissions[]
    createRole: builder.mutation<IApiResponse<IRole>, { body: FormData }>({
      query: ({ body }) => ({
        url: "/v1/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    // POST /v1/roles/:id — form-data: name, permissions[], _method=PUT
    updateRole: builder.mutation<IApiResponse<IRole>, { params: { id: number }; body: FormData }>({
      query: ({ params, body }) => ({
        url: `/v1/roles/${params.id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    // GET /v1/role-users?page=&per_page=&search=
    getRoleUsers: builder.query<IApiResponse<ILaravelPage<IRoleUser>>, IGetRoleUsersArgs>({
      query: ({ page, per_page, search }) => ({
        url: "/v1/role-users",
        method: "GET",
        params: { page, per_page, search: search || undefined },
      }),
      providesTags: [tagTypes.settings],
    }),

    // GET /v1/role-users/:id
    getRoleUserDetails: builder.query<IApiResponse<IRoleUser>, number>({
      query: (id) => ({
        url: `/v1/role-users/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    // POST /v1/role-users/:id/role — form-data: role_id, _method=PUT
    updateUserRole: builder.mutation<IApiResponse<IRoleUser>, { params: { id: number }; body: FormData }>({
      query: ({ params, body }) => ({
        url: `/v1/role-users/${params.id}/role`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    // POST /v1/create-user — form-data: first_name, last_name, email, phone,
    // user_type (always community_user here), role_id, password
    createUser: builder.mutation<IMutationResponse, { body: FormData }>({
      query: ({ body }) => ({
        url: "/v1/create-user",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),
  }),
});

export const {
  useUpdateCommunityMutation,
  useGetRolesQuery,
  useGetRoleDetailsQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useCreateUserMutation,
  useGetRoleUsersQuery,
  useGetRoleUserDetailsQuery,
  useUpdateUserRoleMutation,
} = settingsApi;

export default settingsApi;
