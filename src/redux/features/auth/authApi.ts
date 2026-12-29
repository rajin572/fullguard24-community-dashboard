import { IMeResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // POST /v1/auth/login — form-data: email, password
    login: build.mutation({
      query: (req: { body: FormData }) => ({
        url: `/v1${auth_url}/login`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    // GET /v1/auth/me — pass a token to call it before the session is saved.
    getMe: build.query<IMeResponse, string | void>({
      query: (token) => ({
        url: `/v1${auth_url}/me`,
        method: "GET",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }),
      // Refreshed after the community settings are saved (they live in data.community).
      providesTags: [tagTypes.auth],
    }),
    forgetPassword: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/forgot-password-otpByEmail`,
          method: "POST",
          body: req.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    resendForgetOTP: build.mutation({
      query: (req) => {
        return {
          url: `/otp/resend-email-otp`,
          method: "PATCH",
          body: req.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    forgetOtpVerify: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/forgot-password-otp-match`,
          method: "PATCH",
          body: req.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    resetPassword: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/forgot-password-reset`,
          method: "PATCH",
          body: req.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    changePassword: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/change-password`,
          method: "PATCH",
          body: req.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useForgetPasswordMutation,
  useResendForgetOTPMutation,
  useForgetOtpVerifyMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;

export default authApi;
