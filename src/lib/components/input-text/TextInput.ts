import type { Validator } from "./types";
import validate from "./validate";

export class TextInputComponent extends HTMLElement {
  static formAssociated = true;
  private internals: ElementInternals;
  private attr: Record<string, string> = {};

  public validator: Validator | null = null;

  static get observedAttributes() {
    return ["required", "value", "disabled"];
  }

  constructor() {
    super();

    this.internals = this.attachInternals();

    const template = document.createElement("template");
    template.innerHTML = `
<style>
  :host {
    display: block;
    font-family: var(--font-default, system-ui);
    font-size: var(--font-body-sm, 0.875rem);
    contain: content;
  }

  .control {
    width: 100%;
  }

  input {
    height: var(--input-min-dimension, 40px);
    width: 100%;
    padding-left: var(--padding-sm, 12px);
    font-size: var(--font-body-md, 1rem);
    font-family: inherit;
    color: inherit;
    background: #fff;
    border: var(--border-default, 1px solid #a0a0a0);
    border-radius: 6px;
    outline: none;
    box-sizing: border-box;
    transition: 
      border-color 0.2s ease,
      box-shadow 0.2s ease,
      background 0.2s ease,
      color 0.2s ease;
  }

  input:focus {
    border-color: var(--border-focus, #0066ff);
    box-shadow: 0 0 0 3px var(--focus-ring, rgba(0, 102, 255, 0.25));
  }

  .error,
  .error:hover,
  .error:focus,
  .error:active {
    border-color: var(--border-error, #d32f2f) !important;
    background: var(--error-bg, #fff5f5) !important;
    color: var(--color-error, #d32f2f) !important;
    box-shadow: 0 0 0 3px var(--error-ring, rgba(211, 47, 47, 0.2)) !important;
    border-radius: 6px !important;
    animation: errorPulse 0.6s ease-out;
  }

  .message {
    margin-top: var(--margin-xxs, 4px);
    min-height: 1.2em;
    color: var(--color-error, #d32f2f);
    font-weight: var(--font-weight-default, 500);
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  }

  .message:not(:empty) {
    opacity: 1;
    transform: translateY(0);
  }

  input[disabled] {
    opacity: var(--opacity-disabled, 0.6);
    background: var(--color-disable, #f5f5f5);
    border-color: var(--border-disable, #c0c0c0);
    border-radius: 6px;
    cursor: not-allowed;
    pointer-events: none;
  }

  input[disabled]:hover,
  input[disabled]:focus,
  input[disabled]:active {
    border-color: var(--border-disable, #c0c0c0);
    box-shadow: none;
  }

  @keyframes errorPulse {
    0%, 100% { box-shadow: 0 0 0 3px var(--error-ring, rgba(211, 47, 47, 0.2)); }
    50%      { box-shadow: 0 0 0 8px transparent; }
  }
</style>

      <section class="control">
        <input type="text" />
      </section>
      <section class="message"></section>
    `;

    this.attachShadow({ mode: "open" });
    this.shadowRoot!.append(template.content.cloneNode(true));
  }

  get input(): HTMLInputElement {
    return this.shadowRoot!.querySelector("input")!;
  }


  get value(): string {
    return this.input.value;
  }

  set value(value: string) {
    this.input.value = value;
  }


  get required(): boolean {
    return this.input.required;
  }

  set required(value: boolean | string) {
    const bool = String(value) === "true";
    if (bool) {
      this.input.setAttribute("required", "required");
    } else {
      this.input.removeAttribute("required");
    }
  }


  get disabled(): boolean {
    return this.input.disabled;
  }

  set disabled(value: boolean | string) {
    const bool = String(value) === "true";
    if (bool) {
      this.input.setAttribute("disabled", "true");
    } else {
      this.input.removeAttribute("disabled");
    }
  }


  get validity() {
    return this.internals.validity;
  }

  get validationMessage() {
    return this.internals.validationMessage;
  }

  checkValidity() {
    return this.internals.checkValidity();
  }

  reportValidity() {
    return this.internals.reportValidity();
  }

  setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement) {
    this.internals.setValidity(flags, message, anchor);
  }


  connectedCallback() {
    this.input.onblur = () => {
      this.onValidate(true);
    };

    for (const prop in this.attr) {
      this.input.setAttribute(prop, this.attr[prop]);
    }

    this.onValidate(false);
  }

  attributeChangedCallback(name: string, prev: string | null, next: string | null) {
    if (next == null) return;

    this.attr[name] = next;

    switch (name) {
      case "value":
        this.value = next;
        break;
      case "required":
        this.required = next;
        break;
      case "disabled":
        this.disabled = next;
        break;
    }
  }

  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  onValidate(showError: boolean) {
    validate(this as any, showError);
  }
}

customElements.define("input-text", TextInputComponent);
