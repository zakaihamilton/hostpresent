import styles from "./ToolbarMenuShared.module.css";

const buttonStyles = {
  outlined: [
    styles.buttonBase,
    styles.buttonOutline,
    styles.buttonTransitionBorder,
    styles.buttonHover,
    styles.buttonFocus,
    styles.buttonFocusRaised,
  ],
  rounded: [
    styles.buttonBase,
    styles.buttonRoundedBorder,
    styles.buttonTransition,
    styles.buttonHover,
    styles.buttonLiftHover,
    styles.buttonPressed,
    styles.buttonFocus,
  ],
};

export function toolbarButtonClass(variant = "outlined", ...classes) {
  return [...buttonStyles[variant], ...classes.filter(Boolean)].join(" ");
}
