"use client";
import AuthLayout from "@/Components/Shared/AuthLayout";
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
        //     Cookies.remove("fullguard_community_forgetOtpMatchToken");
        //     router("/sign-in");
        // }
        form.reset();
        Cookies.remove("fullguard_community_forgetOtpMatchToken");
        router("/sign-in");
    };
    return (
        <AuthLayout
            subtitle="Reset your password"
            cardTitle="Reset password"
            cardDescription="Choose a strong password to protect your account."
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup>
                    <FormPassword
                        prefix={<MdPassword size={18} />}
                        control={form.control}
                        name="password"
                        label="New Password"
                        placeholder="Enter your password"
                        inputClassName="bg-primary-color! border-base-color/30!"
                    />
                    <FormPassword
                        prefix={<MdPassword size={18} />}
                        control={form.control}
                        name="confirmPassword"
                        label="Confirm New Password"
                        placeholder="Enter your password"
                        inputClassName="bg-primary-color! border-base-color/30!"
                    />
                    <Button variant="secondary" className="w-full" type="submit">
                        Reset Password
                    </Button>
                </FieldGroup>
            </form>

            <Link
                to="/sign-in"
                className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-base-color transition-colors mt-6"
            >
                <FaArrowLeftLong className="size-3.5" />
                Back to Login
            </Link>
        </AuthLayout>
    );
};
export default UpdatePassword;
