export const convertMeterToFeet = (value) => {
  if (!value || isNaN(value)) return "";
  return (parseFloat(value) * 3.28084).toFixed(2);
};
