import React, { useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "../context/AuthContext";

const Login: React.FC = () => {
    const { isLoggedIn, login } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    useEffect(() => {
        if (isLoggedIn) {
            navigate({ to: "/" });
        }
    }, [isLoggedIn, navigate]);

    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        onSubmit: async ({ value }) => {
            // Mock login - just validate fields are not empty
            if (value.email && value.password) {
                login();
                navigate({ to: "/" });
            }
        },
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-gray-600">
                        Sign in to your Real Estate account
                    </p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        form.handleSubmit();
                    }}
                >
                    <div className="space-y-6">
                        {/* Email Field */}
                        <form.Field
                            name="email"
                            validators={{
                                onChange: ({ value }) => {
                                    if (!value) {
                                        return "Email is required";
                                    }
                                    if (
                                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                                            value
                                        )
                                    ) {
                                        return "Invalid email format";
                                    }
                                    return undefined;
                                },
                            }}
                        >
                            {(field) => (
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={field.state.value}
                                        onChange={(e) =>
                                            field.handleChange(e.target.value)
                                        }
                                        onBlur={field.handleBlur}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                    />
                                    {field.state.meta.errors && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {field.state.meta.errors[0]}
                                        </p>
                                    )}
                                </div>
                            )}
                        </form.Field>

                        {/* Password Field */}
                        <form.Field
                            name="password"
                            validators={{
                                onChange: ({ value }) => {
                                    if (!value) {
                                        return "Password is required";
                                    }
                                    if (value.length < 6) {
                                        return "Password must be at least 6 characters";
                                    }
                                    return undefined;
                                },
                            }}
                        >
                            {(field) => (
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        value={field.state.value}
                                        onChange={(e) =>
                                            field.handleChange(e.target.value)
                                        }
                                        onBlur={field.handleBlur}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                    />
                                    {field.state.meta.errors && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {field.state.meta.errors[0]}
                                        </p>
                                    )}
                                </div>
                            )}
                        </form.Field>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                        >
                            Sign In
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Demo credentials: any email and password (min 6 chars)
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
