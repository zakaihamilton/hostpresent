import hiddenStyles from "@/components/ui/VisuallyHidden.module.css";
import {
  PARTICIPANT_MODE,
  participantModeLabel,
} from "@/lib/settings/displayNameSettings";
import stateStyles from "../ParticipantModeState.module.css";
import styles from "./ParticipantModeToggle.module.css";

export function ParticipantModeToggle({
  value,
  onChange,
  compact = false,
}: {
  value?: any;
  onChange?: any;
  compact?: any;
}) {
  return (
    <fieldset
      className={`${styles.group} ${compact ? styles.groupCompact : ""}`}
    >
      <legend className={hiddenStyles.visuallyHidden}>
        Participation mode
      </legend>
      <button
        type="button"
        className={`${styles.option} ${value === PARTICIPANT_MODE.AVAILABLE ? stateStyles.active : ""}`}
        aria-pressed={value === PARTICIPANT_MODE.AVAILABLE}
        onClick={() => onChange(PARTICIPANT_MODE.AVAILABLE)}
      >
        {participantModeLabel(PARTICIPANT_MODE.AVAILABLE)}
      </button>
      <button
        type="button"
        className={`${styles.option} ${value === PARTICIPANT_MODE.LISTENING ? stateStyles.active : ""}`}
        aria-pressed={value === PARTICIPANT_MODE.LISTENING}
        onClick={() => onChange(PARTICIPANT_MODE.LISTENING)}
      >
        {participantModeLabel(PARTICIPANT_MODE.LISTENING)}
      </button>
    </fieldset>
  );
}
