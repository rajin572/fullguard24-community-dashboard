"use client";
import AuthLayout, { authButtonClassName, authInputClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
// import { useForgetPasswordMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { zodResolver } from "@hookform/resolvers/zod";
// import Cookies from "js-cookie";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { forgetPasswordSchema, ForgetPasswordFormValues } from "@/schemas/forgetPassword";

const ForgotPassword = () => {
    const form = useForm<ForgetPasswordFormValues>({
        resolver: zodResolver(forgetPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const router = useNavigate();
    const userExist = useUserData();
    // const [forgetPassword] = useForgetPasswordMutation();

    useEffect(() => {
        if (userExist?.role === "admin") {
            router("/", { replace: true });
        }
    }, [router, userExist]);

    const onFinish = async (_data: ForgetPasswordFormValues) => {
        // const res = await tryCatchWrapper(
        //     forgetPassword,
        //     { body: _data },
        //     {
        //         toastLoadingMessage: "Sending OTP...",
        //     }
        // );
        // if (res?.statusCode === 200) {
        //     form.reset();
        //     Cookies?.remove("gemini_secure_community_forgetOtpMatchToken")
        //     Cookies.set("gemini_secure_community_forgetToken", res.data.forgetToken, {
        //         path: "/",
        //         expires: 1,
        //     });
        //     Cookies.set(
        //         "gemini_secure_community_forgetEmail",
        //         JSON.stringify(_data.email),
        //         {
        //             path: "/",
        //             expires: 1,
        //         }
        //     );
        //     router("/forgot-password/otp-verify");
        // }
        form.reset();
        router("/forgot-password/otp-verify");
    };
    return (
        <AuthLayout
            subtitle="Reset your password"
            cardTitle="Forgot Password?"
            cardDescription="Enter your email address and we will send you a verification code"
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup className="gap-5">
                    <FormInput
                        prefix={<MdOutlineEmail size={18} className="text-secondbase-color" />}
                        control={form.control}
                        name="email"
                        label="Email Address"
                        placeholder="admin@dashboard.com"
                        inputClassName={authInputClassName}
                    />
                    <Button className={authButtonClassName} type="submit">
                        Send OTP Code
                    </Button>
                </FieldGroup>
            </form>

            <Link
                to="/sign-in"
                className="flex items-center justify-center gap-2 text-sm text-secondbase-color hover:text-base-color transition-colors mt-6 pt-5 border-t border-white/5"
            >
                <FaArrowLeftLong className="size-3.5" />
                Back to Login
            </Link>
        </AuthLayout>
    );
};
export default ForgotPassword;
