export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

export const Validation = {
  email: {
    required: "PLEASE_ENTER_EMAIL",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "PLEASE_PROVIDE_A_VALID_EMAIL_ADDRESS",
    },
    minLength: {
      value: 5,
      message: "EMAIL_MUST_BE_5_CHARACTER",
    },
    maxLength: {
      value: 100,
      message: "EMAIL_NOT_LESS_THAN_100_CHARACTER",
    },
    ...sanitizeHtmlTags(),
  },

  password: {
    required: "ENTER_PASSWORD",
    minLength: {
      value: 6,
      message: "PASSWORD_MUST_6_CH",
    },
    maxLength: {
      value: 12,
      message: "PASSWORD_NOT_MORE_THAN_12_CH",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message: "PASSWORD_MUST_CONTAIN",
    },
    ...sanitizeHtmlTags(),
  },
  OLD_PASSWORD: {
    required: "ENTER_PASSWORD",
    minLength: {
      value: 6,
      message: "PASSWORD_MUST_6_CH",
    },
    maxLength: {
      value: 12,
      message: "PASSWORD_NOT_MORE_THAN_12_CH",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message: "PASSWORD_MUST_CONTAIN",
    },
  },
  passwordForLogin: {
    required: "PLEASE_ENTER_PASSWORD",
  },
  confirmPassword: {
    required: "PASSWORD_NOT_MATCHED",
    minLength: {
      value: 6,
      message: "Password must be at least 7 characters.",
    },
    maxLength: {
      value: 12,
      message: "Password must be less than 20 characters.",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message:
        "Password must contain, one uppercase letter, special character and digit",
    },
  },
};
