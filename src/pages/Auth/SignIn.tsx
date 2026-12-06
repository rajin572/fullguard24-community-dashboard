import AuthLayout, { authButtonClassName, authInputClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput, FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
import { useLazyGetMeQuery, useLoginMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { extractCommunityId, isAllowedUserType, saveSession } from "@/utils/authSession";
import { ILoginResponse } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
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

    const [login, { isLoading: isLoggingIn }] = useLoginMutation();
    const [getMe, { isFetching: isLoadingProfile }] = useLazyGetMeQuery();
    const isLoading = isLoggingIn || isLoadingProfile;

    const userExist = useUserData();

    useEffect(() => {
        if (userExist) {
            router("/", { replace: true });
        }
    }, [router, userExist]);

    const onFinish = async (data: SignInFormValues) => {
        const formData = new FormData();
        formData.append("email", data.email);
        formData.append("password", data.password);

        const res = (await tryCatchWrapper(
            login,
            { body: formData },
            { showToast: false }
        )) as Partial<ILoginResponse> & { message: string };

        if (!res?.success || !res.data) {
            toast.error(res?.message || "Login failed. Please try again.");
            return;
        }

        const { access_token, refresh_token, expires_in, user } = res.data;

        // Only community_admin and community_user may use this dashboard.
        if (!isAllowedUserType(user?.user_type)) {
            toast.error("Access denied. This dashboard is for community accounts only.");
            return;
        }

        Cookies.remove("gemini_secure_community_forgetToken");
        Cookies.remove("gemini_secure_community_forgetEmail");
        Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
        // community_id for GET calls comes from the login user. /auth/me is
        // only a fallback in case an account's login response lacks it.
        let communityId = extractCommunityId(user);
        if (communityId == null) {
            const me = await getMe(access_token).unwrap().catch(() => undefined);
            communityId = extractCommunityId(me?.data);
        }
        saveSession(access_token, refresh_token, user, expires_in, communityId);

        toast.success(res.message || "Logged in successfully.");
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

                    <Button className={authButtonClassName} type="submit" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                </FieldGroup>
            </form>
        </AuthLayout>
    );
};
export default SignIn;
