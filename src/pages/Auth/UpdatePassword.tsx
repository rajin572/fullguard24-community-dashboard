"use client";
import AuthLayout, { authButtonClassName, authInputClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
// import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { changePasswordSchema, ChangePasswordFormValues } from "@/schemas/changePassword";

const UpdatePassword = () => {
    const form = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    const router = useNavigate();
    const userExist = useUserData();
    // const [resetPassword] = useResetPasswordMutation();

    useEffect(() => {
        if (userExist?.role === "admin") {
            router("/", { replace: true });
        }
    }, [router, userExist]);

    const onFinish = async (_data: ChangePasswordFormValues) => {
        // const value = {
        //     newPassword: _data.password,
        //     confirmPassword: _data.confirmPassword,
        // };

        // const res = await tryCatchWrapper(
        //     resetPassword,
        //     { body: value },
        //     { toastLoadingMessage: "Resetting password..." }
        // );
        // if (res?.statusCode === 200) {
        //     form.reset();
        //     Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
        //     router("/sign-in");
        // }
        form.reset();
        Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
        router("/sign-in");
    };
    return (
        <AuthLayout
            subtitle="Reset your password"
            cardTitle="Reset password"
            cardDescription="Choose a strong password to protect your account."
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup className="gap-5">
                    <FormPassword
                        prefix={<MdPassword size={18} className="text-secondbase-color" />}
                        control={form.control}
                        name="password"
                        label="New Password"
                        placeholder="Enter your password"
                        inputClassName={authInputClassName}
                    />
                    <FormPassword
                        prefix={<MdPassword size={18} className="text-secondbase-color" />}
                        control={form.control}
                        name="confirmPassword"
                        label="Confirm New Password"
                        placeholder="Enter your password"
                        inputClassName={authInputClassName}
                    />
                    <Button className={authButtonClassName} type="submit">
                        Reset Password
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
export default UpdatePassword;
