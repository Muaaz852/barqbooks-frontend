import animation from "../../../public/images/spinner.json";
import Lottie from "lottie-react";

type SpinnerProps = {
  loop?: boolean;
  width?: string;
  height?: string;
};
export default function Spinner({
  loop = true,
  width = "160px",
  height = "160px",
}: SpinnerProps) {
  return (
    <div className={`tw-w-[${width}] tw-h-[${height}]`}>
      <Lottie animationData={animation} loop={loop} />;
    </div>
  );
}
