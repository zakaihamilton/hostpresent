import { ArrowLeft } from "@/components/ui/Icons";
import styles from "@/components/ui/SquareIconButton.module.css";
import { Tooltip } from "@/components/ui/Tooltip";

export function BackButton({
  label = "Back",
  onClick,
  className = "",
}: {
  label?: any;
  onClick?: any;
  className?: any;
}) {
  return (
    <Tooltip text={label} placement="bottom">
      <button
        type="button"
        className={`${styles.button} ${styles.backButton} ${className}`.trim()}
        onClick={onClick}
        aria-label={label}
      >
        <ArrowLeft size={20} />
      </button>
    </Tooltip>
  );
}
