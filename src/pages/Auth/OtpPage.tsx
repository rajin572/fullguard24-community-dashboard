"use client";
import { useState } from "react";
import OTPInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "sonner";
import AuthLayout, { authButtonClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { OTP_LENGTH, otpSchema } from "@/schemas/otp";
// import { useForgetOtpVerifyMutation, useResendForgetOTPMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const OTPVerify = () => {
  const router = useNavigate();
  const [otp, setOtp] = useState("");

  const forgottenEmail = JSON.parse(
    Cookies.get("gemini_secure_community_forgetEmail") || "null"
  ) ?? "admin@dashboard.com";

  // const [otpMatch] = useForgetOtpVerifyMutation();
  // const [resendOtp] = useResendForgetOTPMutation();

  const handleOTPSubmit = async () => {
    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    // const res = await tryCatchWrapper(
    //   otpMatch,
    //   { body: { otp: parsed.data.otp } },
    //   { toastLoadingMessage: "Verifying OTP..." }
    // );
    // if (res?.statusCode === 200) {
    //   Cookies.remove("gemini_secure_community_forgetToken");
    //   Cookies.remove("gemini_secure_community_forgetEmail");
    //   Cookies.set(
    //     "gemini_secure_community_forgetOtpMatchToken",
    //     res.data,
    //     {
    //       path: "/",
    //       expires: 1,
    //     }
    //   );

    setOtp("");
    router("/update-password");
    // }
  };

  const handleResendOtp = async () => {
    // await tryCatchWrapper(
    //   resendOtp,
    //   {
    //     body: {
    //       purpose: "forget-password",
    //     },
    //   },
    //   { toastLoadingMessage: "Resending OTP..." }
    // );
  };

  return (
    <AuthLayout
      subtitle="Reset your password"
      cardTitle="Enter OTP Code"
      cardDescription={`Enter the ${OTP_LENGTH}-digit code sent to your email`}
    >
      <div className="text-center">
        <p className="text-sm text-secondbase-color">We sent a {OTP_LENGTH}-digit code to:</p>
        <p className="text-sm font-bold text-base-color mt-1">{forgottenEmail}</p>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-base-color text-center mb-3">Enter OTP Code</p>
        <div className="flex justify-center">
          <OTPInput
            inputStyle="!w-[50px] h-[50px] sm:!w-[56px] sm:!h-[56px] text-lg !bg-[#0b1324] border !border-white/10 focus:!border-cyan-400/60 outline-none rounded-lg font-semibold !mr-2.5 last:!mr-0 !text-base-color"
            value={otp}
            onChange={setOtp}
            numInputs={OTP_LENGTH}
            renderInput={(props) => <input {...props} required />}
          />
        </div>
      </div>

      <p className="text-sm text-secondbase-color text-center mt-4">
        Didn't receive the code?{" "}
        <span
          onClick={handleResendOtp}
          className="text-cyan-400 font-semibold cursor-pointer hover:underline"
        >
          Resend OTP
        </span>
      </p>

      <Button onClick={handleOTPSubmit} className={`${authButtonClassName} mt-6`} type="button">
        Verify OTP
      </Button>

      <Link
        to="/forgot-password"
        className="flex items-center justify-center text-sm font-medium text-base-color hover:text-cyan-400 transition-colors mt-4"
      >
        Change Email
      </Link>
    </AuthLayout>
  );
};
export default OTPVerify;
