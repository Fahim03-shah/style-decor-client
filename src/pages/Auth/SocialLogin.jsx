import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../utils/format";

const SocialLogin = ({ onSuccess }) => {
  const { googleLogin } = useAuth();

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Welcome to StyleDecor!");
      onSuccess?.();
    } catch (err) {
      toast.error(errorMessage(err, "Google sign-in failed"));
    }
  };

  return (
    <>
      <div className="divider text-xs text-base-content/50">OR</div>
      <button type="button" onClick={handleGoogle} className="btn btn-outline w-full border-base-300">
        <FcGoogle className="text-xl" /> Continue with Google
      </button>
    </>
  );
};

export default SocialLogin;
