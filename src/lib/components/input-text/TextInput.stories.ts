import { html } from "lit-html";
import type { Meta, StoryObj } from "@storybook/web-components";
import { TextInputComponent } from "./TextInput";
import type {
  Validator,
  ValidatorsMapping,
  TextInputInterface,
} from "./types";

const validators: ValidatorsMapping = {
  username: {
    validations: [
      {
        flag: { valueMissing: true },
        message: "Error: Required",
        condition: (input) => input.required && input.value.length === 0,
      },
    ],
  },
};

type Args = {
  onValidate: () => void;
  disabled: boolean;
  required: boolean;
};

const meta: Meta<Args> = {
  title: "Components/Inputs/TextInput",
  component: "input-text",
  argTypes: {
    onValidate: {
      control: false,
    },
  },
  render: ({ onValidate, disabled, required }: Args) => html`
    <form @validate=${onValidate}>
      <input-text
        name="username"
        ?disabled=${disabled}
        ?required=${required}
      ></input-text>
    </form>
  `,
};

export default meta;


export const Primary: StoryObj<Args> = {
  args: {
    onValidate: () => {
      const element = document.querySelector(
        'input-text[name="username"]'
      ) as TextInputInterface | null;
      if (element) {
        console.log(element.validity.valid ? "VALID" : "INVALID");
      }
    },
    disabled: false,
    required: false,
  },
  play: () => {
    const element = document.querySelector(
      'input-text[name="username"]'
    ) as TextInputInterface | null;
    if (!element) return;

    const elementName = element.getAttribute("name")!;
    element.validator = validators[elementName];

    console.log(element.validator);
    for (const rule of element.validator.validations) {
      if (rule.condition(element)) {
        console.log(rule.message);
      }
    }
  },
};


export const Required: StoryObj<Args> = {
  args: {
    onValidate: () => {
      const element = document.querySelector(
        'input-text[name="username"]'
      ) as TextInputInterface | null;
      if (element) {
        console.log(element.validity.valid ? "VALID" : "INVALID");
      }
    },
    disabled: false,
    required: true,
  },
  play: () => {
    const element = document.querySelector(
      'input-text[name="username"]'
    ) as TextInputInterface | null;
    if (!element) return;

    element.validator = validators["username"];
    console.log(element.validator);

    for (const rule of element.validator.validations) {
      if (rule.condition(element)) {
        console.log(rule.message);
      }
    }
  },
};


export const Error: StoryObj<Args> = {
  args: {
    onValidate: () => {
      const element = document.querySelector(
        'input-text[name="username"]'
      ) as TextInputInterface | null;
      if (element) {
        console.log(element.validity.valid ? "VALID" : "INVALID");
      }
    },
    disabled: false,
    required: true,
  },
  play: () => {
    const element = document.querySelector(
      'input-text[name="username"]'
    ) as TextInputInterface | null;
    if (!element) return;

    element.validator = validators["username"];
    element.input.focus();
    element.input.blur();
  },
};


export const Disabled: StoryObj<Args> = {
  args: {
    onValidate: () => {
      const element = document.querySelector(
        'input-text[name="username"]'
      ) as TextInputInterface | null;
      if (element) {
        console.log(element.validity.valid ? "VALID" : "INVALID");
      }
    },
    disabled: true,
    required: false,
  },
};
