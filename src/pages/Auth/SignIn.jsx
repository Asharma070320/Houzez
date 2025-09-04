import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../constants/routes";
import {
  Building2,
  Users,
  Mail,
  Shield,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import logo from "../../assets/QMSSignInLogo.png";
const SignIn = () => {
  const [loginType, setLoginType] = useState("super_admin");
  const [step, setStep] = useState("credentials"); // 'credentials' or 'otp'
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { sendOTP, verifyOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || ROUTES.PRIVATE.DASHBOARD;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (step === "credentials") {
        // Send OTP for both user types
        const result = await sendOTP(formData.email);
        if (result.success) {
          setStep("otp");
        } else {
          setError(result.error);
        }
      } else {
        // Verify OTP
        const result = await verifyOTP(formData.email, formData.otp);
        if (result.success) {
          navigate(from, { replace: true });
        } else {
          setError(result.error);
        }
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
        <div className="relative z-10 flex flex-col justify-center px-12 py-24">
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <div className=" p-3 rounded-xl">
                {/* <Building2 className="w-8 h-8 text-white" /> */}
                <img src={logo} alt="" className="w-40" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Houzez QMS</h1>
                <p className="text-slate-300">Professional Management Portal</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-slate-300">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">
                  Secure Authentication
                </h3>
                <p className="text-sm">
                  Multi-factor authentication with OTP verification
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">
                  Site Inspection Management
                </h3>
                <p className="text-sm">
                  Comprehensive tools for property inspection workflows
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">
                  Real-time Analytics
                </h3>
                <p className="text-sm">
                  Monitor performance and track inspection metrics
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-600 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-600 rounded-full opacity-5 blur-3xl"></div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile header */}
          <div className="lg:hidden text-center mb-12">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Houzez Admin</h1>
            <p className="text-slate-600 mt-2">
              Professional Management Portal
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {step === "credentials"
                  ? "Welcome Back"
                  : "Verify Your Identity"}
              </h2>
              <p className="text-slate-600">
                {step === "credentials"
                  ? "Enter your credentials to access the admin portal"
                  : "Please enter the verification code sent to your email"}
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step === "credentials"
                        ? "bg-blue-600 text-white"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    1
                  </div>
                  <span className="ml-2 text-sm font-medium text-slate-600">
                    Email
                  </span>
                </div>
                <div
                  className={`w-12 h-0.5 ${
                    step === "otp" ? "bg-blue-600" : "bg-slate-200"
                  }`}
                ></div>
                <div className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step === "otp"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    2
                  </div>
                  <span className="ml-2 text-sm font-medium text-slate-600">
                    Verify
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {step === "credentials" ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                      <input
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                        type="email"
                        required
                        className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-slate-900 placeholder:text-slate-400"
                        placeholder="admin@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Verification Code
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                        maxLength={4}
                        className="w-full px-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-2xl tracking-[0.5em] font-bold text-slate-900 placeholder:text-slate-400 transition-all duration-200"
                        placeholder="••••"
                        value={formData.otp}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            otp: e.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
                    </div>
                    <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-sm text-blue-800 font-medium">
                        Code sent to:{" "}
                        <span className="font-bold">{formData.email}</span>
                      </p>
                      <p className="text-xs text-blue-600 mt-1">
                        Check your email and enter the 4-digit verification code
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("credentials")}
                    className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Change email address
                  </button>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-5 h-5 text-red-400">⚠</div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-red-800">
                        {error}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    Processing...
                  </div>
                ) : step === "credentials" ? (
                  "Send Verification Code"
                ) : (
                  "Verify & Sign In"
                )}
              </button>
            </div>

            {step === "credentials" && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-3">
                    Secure authentication powered by OTP verification
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-xs text-slate-400">
                    <span className="flex items-center">
                      <Shield className="w-3 h-3 mr-1" />
                      SSL Encrypted
                    </span>
                    {/* <span>•</span> */}
                    {/* <span>GDPR Compliant</span> */}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-xs text-slate-500">
              © 2025 Houzez Admin. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
