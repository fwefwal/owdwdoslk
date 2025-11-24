export type Validator = {
  validations: {
    flag: ValidityStateFlags;
    condition: (elem: TextInputInterface) => boolean;
    message?: string;
  }[];
};

export type ValidatorsMapping = {
  [K: string]: Validator;
};

export type TextInputInterface = HTMLElement &
  Pick<HTMLInputElement, 'value' | 'required' | 'disabled'> & {
    validator: Validator | null;
    validity: ValidityState;
    validationMessage: string;
    input: HTMLInputElement;
    checkValidity(): boolean;
    reportValidity(): boolean;
    setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement): void;
  };
