import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { tagTypesList } from "../tagTypes";
import Cookies from "js-cookie";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getBaseUrl } from "../../helpers/config/envConfig";
import {
  ACCESS_TOKEN_KEY,
  applyGetParamRules,
  clearSession,
  SESSION_EXPIRED_PATH,
} from "../../utils/authSession";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  // Auth goes in the Authorization header. The API answers CORS with
  // `Access-Control-Allow-Origin: *`, which browsers reject for "include".
  credentials: "same-origin",
  prepareHeaders: (headers) => {
    const token = Cookies.get(ACCESS_TOKEN_KEY);
    const resendOtptoken = Cookies.get("gemini_secure_community_forgetToken");
    const resetPasswordToken = Cookies.get("gemini_secure_community_forgetOtpMatchToken");

    headers.set("Accept", "application/json");
    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    if (resendOtptoken) {
      headers.set("token", `${resendOtptoken}`);
    }
    if (resetPasswordToken) {
      headers.set("token", `${resetPasswordToken}`);
    }

    return headers;
  },
});

// Applies the GET param rules, and sends the user back to sign-in when
// the token is expired or revoked.
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  const request: FetchArgs = typeof args === "string" ? { url: args } : args;
  const url = request.url;

  // GET rules from API_INTEGRATION_RULES.md: community_id scope + max limit.
  const isGet = (request.method ?? "GET").toUpperCase() === "GET";
  const finalArgs = isGet
    ? { ...request, params: applyGetParamRules(request.params) }
    : request;

  const result = await rawBaseQuery(finalArgs, api, extraOptions);

  // An expired or revoked token: show the session-expired screen once.
  if (result.error?.status === 401 && !url.includes("/auth/login")) {
    clearSession();
    const { pathname } = window.location;
    if (pathname !== "/sign-in" && pathname !== SESSION_EXPIRED_PATH) {
      window.location.replace(SESSION_EXPIRED_PATH);
    }
  }

  return result;
};

// const baseQueryWithRefreshToken = async (args, api, extraOptions) => {
//   let result = await baseQuery(args, api, extraOptions);

//   if (result?.error?.status === 401) {
//     const res = await fetch(`${getBaseUrl()}/auth/refresh-token`, {
//       method: "POST",
//       credentials: "include",
//     });

//     const data = await res.json();
//     if (data?.data?.accessToken) {
//       const user = api.getState().auth.user;

//       api.dispatch(
//         setUser({
//           user,
//           token: data.data.accessToken,
//         })
//       );

//       result = await baseQuery(args, api, extraOptions);
//     } else {
//       // api.dispatch(logout());
//     }
//   }

//   return result;
// };

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQuery,
  endpoints: () => ({}),
  tagTypes: tagTypesList,
});
