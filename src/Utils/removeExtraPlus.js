// Removes extra "+" signs
export function removeExtraPlusSigns(str) {
  let newStr = "+" + str;
  return newStr.replace(/\++/g, "+");
}
