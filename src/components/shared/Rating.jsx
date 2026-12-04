import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

const Rating = ({ value = 0, showValue = true }) => {
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (value >= i + 1) return <FaStar key={i} />;
    if (value >= i + 0.5) return <FaStarHalfAlt key={i} />;
    return <FaRegStar key={i} />;
  });
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <span className="flex text-accent">{stars}</span>
      {showValue && <span className="font-semibold">{Number(value).toFixed(1)}</span>}
    </span>
  );
};

export default Rating;
