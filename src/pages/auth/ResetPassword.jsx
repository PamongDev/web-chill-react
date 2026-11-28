
import { Link } from "react-router-dom";
import { useResetPassword } from "../../hooks/useResetPassword";
import "../../styles/auth.css";

function ResetPassword() {
    const {
        token,
        newPassword,
        confirmPassword,
        message,
        isLoading,
        isSuccess,
        handleChange,
        handleSubmit,
    } = useResetPassword();

    return (
        <div className="page">
            <main className="auth-main">
                <section className="login-card">

                    <div className="login-welcome">
                        <div className="welcome-content">
                            <img
                                src="/assets/images/main/logo only no bg.png"
                                alt="Chill"
                                className="welcome-logo"
                            />

                            <h1>
                                Welcome to
                                <span>Your Cinema</span>
                            </h1>

                            <p>
                                Your place to relax, discover,
                                and enjoy your favorite content.
                            </p>
                        </div>

                        <div className="welcome-footer">
                            <span>Relax. Watch. Enjoy.</span>
                        </div>
                    </div>

                    <div className="login-form-panel">
                        <div className="form-header">
                            <h2>New Password</h2>

                            <p>
                                Create a new password for your Chill account.
                            </p>
                        </div>

                        {!token ? (
                            <div>
                                <p className="auth-message error">
                                    Reset token tidak ditemukan. Silakan minta
                                    link reset password baru.
                                </p>

                                <p className="register-text">
                                    <Link to="/forgot-password">
                                        Request a new reset link
                                    </Link>
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="login-form"
                            >
                                <div className="form-group">
                                    <label htmlFor="newPassword">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        id="newPassword"
                                        name="newPassword"
                                        placeholder="Enter new password"
                                        className="input"
                                        autoComplete="new-password"
                                        value={newPassword}
                                        onChange={handleChange}
                                        minLength={8}
                                        required
                                        disabled={isLoading || isSuccess}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="confirmPassword">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        placeholder="Confirm new password"
                                        className="input"
                                        autoComplete="new-password"
                                        value={confirmPassword}
                                        onChange={handleChange}
                                        minLength={8}
                                        required
                                        disabled={isLoading || isSuccess}
                                    />
                                </div>

                                {message && (
                                    <p className={`auth-message ${isSuccess ? "success" : "error"}`}>
                                        {message}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="button button-primary button-block"
                                    disabled={isLoading || isSuccess}
                                >
                                    {isLoading
                                        ? "Updating..."
                                        : isSuccess
                                            ? "Password Updated"
                                            : "Reset Password"}
                                </button>

                                <p className="register-text">
                                    Remember your password?
                                    <Link to="/sign-in"> Back to login</Link>
                                </p>
                            </form>
                        )}
                    </div>

                </section>
            </main>

            <footer className="auth-footer">
                <p>&copy; 2026 Chill. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default ResetPassword;
