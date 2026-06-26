import animation from "../../../../public/images/spinner.json";
import Lottie from "lottie-react";

export default function Spinner() {
  return (
    <div className="tw-flex tw-items-center tw-justify-center tw-w-full tw-h-screen tw-fixed tw-inset-0 tw-bg-barqbooks-secondary-extraDark/60 tw-backdrop-blur-2xl tw-z-50">
      <Lottie animationData={animation} loop className="tw-w-40 tw-h-40" />
    </div>
  );
}
