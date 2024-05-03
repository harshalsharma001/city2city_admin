export const formatNumber = (num) => {
  if (Number.isInteger(num)) {
    return num.toString();
  } else {
    return num.toFixed(2);
  }
};

export const formatNumberOneDigit = (num) => {
  if (Number.isInteger(num)) {
    return num.toString();
  } else {
    return num.toFixed(1);
  }
};

export const handleInputValue = (
  inputValue,
  min,
  max,
  setValueFunc,
  stateUpdateFunc
) => {
  if (
    inputValue === "" ||
    (/^\d+$/.test(inputValue) && inputValue >= min && inputValue <= max)
  ) {
    setValueFunc(inputValue);
    stateUpdateFunc(inputValue);
  }
};

export const handleInputChange = (e, field, setValueFunc, stateUpdateFunc) => {
  const inputValue = e.target.value;
  if (
    inputValue === "" ||
    (/^\d+$/.test(inputValue) && inputValue >= 1 && inputValue <= 600)
  ) {
    setValueFunc(field, inputValue, { shouldValidate: true });
    stateUpdateFunc(inputValue);
  }
};
