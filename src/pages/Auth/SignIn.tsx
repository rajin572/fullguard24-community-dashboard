import AuthLayout, { authButtonClassName, authInputClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput, FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
// import { useLoginMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { zodResolver } from "@hookform/resolvers/zod";
// import Cookies from "js-cookie";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
// import { toast } from "sonner";
import { signInSchema, SignInFormValues } from "@/schemas/signIn";

const SignIn = () => {
    const form = useForm<SignInFormValues>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const router = useNavigate();

    // const [login] = useLoginMutation();

    const userExist = useUserData();

    useEffect(() => {
        if (userExist?.role === "admin") {
            router("/", { replace: true });
        }
    }, [router, userExist]);

    const onFinish = async (_data: SignInFormValues) => {
        // const res = await tryCatchWrapper(login, { body: _data }, { toastLoadingMessage: "Signing in..." });
        // if (res?.statusCode === 200 && res?.data?.user?.role === "admin") {
        //     Cookies.remove("gemini_secure_community_forgetToken");
        //     Cookies.remove("gemini_secure_community_forgetEmail");
        //     Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
        //     Cookies.set("gemini_secure_community_accessToken", res?.data?.accessToken, {
        //         path: "/",
        //         expires: 365,
        //         secure: false,
        //     });
        //     form.reset();
        //     router("/", { replace: true });
        // } else if (res?.statusCode === 200 && res?.data?.user?.role !== "admin") {
        //     form.reset();
        //     toast.error("Access Denied", {
        //         duration: 2000,
        //     });
        // }
        form.reset();
        router("/", { replace: true });
    };

    return (
        <AuthLayout
            subtitle="Sign in to manage your platform"
            cardTitle="Welcome Back"
            cardDescription="Enter your credentials to access the admin dashboard"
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
                    <FormPassword
                        prefix={<MdPassword size={18} className="text-secondbase-color" />}
                        control={form.control}
                        name="password"
                        label="Password"
                        placeholder="Enter your password"
                        inputClassName={authInputClassName}
                    />

                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm text-secondbase-color cursor-pointer">
                            <input type="checkbox" className="size-4 rounded accent-secondary-color" />
                            Remember me
                        </label>
                        <Link to="/forgot-password" className="text-sm text-cyan-400 font-semibold hover:text-cyan-300 transition-colors">
                            Forgot password?
                        </Link>
                    </div>

                    <Button className={authButtonClassName} type="submit">
                        Sign In
                    </Button>
                </FieldGroup>
            </form>
        </AuthLayout>
    );
};
export default SignIn;
