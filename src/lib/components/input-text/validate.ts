import type { TextInputInterface } from "./types";

export default function validate(element: TextInputInterface, showError: boolean) {
  if (!element.validator || !element.validator.validations) {
    return;
  }

  const messageElement = element.shadowRoot?.querySelector(".message") as
    | HTMLElement
    | null;

  if (messageElement) {
    messageElement.innerHTML = "";
  }

  let invalid = false;

  for (const rule of element.validator.validations) {
    if (rule.condition(element)) {
      element.setValidity(rule.flag, rule.message);
      invalid = true;

      if (!showError) {
        element.dispatchEvent(new CustomEvent("validate", { bubbles: true }));
        return;
      }

      element.input?.classList.add("error");

      if (messageElement && rule.message) {
        const pElement = document.createElement("p");
        pElement.innerHTML = rule.message;
        messageElement.appendChild(pElement);
      }
    }
  }

  if (!invalid) {
    element.setValidity({});
    if (element.input) {
      element.input.classList.remove("error");
    }
    if (messageElement) {
      messageElement.innerHTML = "";
    }
  }

  element.dispatchEvent(new CustomEvent("validate", { bubbles: true }));
}
