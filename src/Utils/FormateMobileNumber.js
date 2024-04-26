export const formatPhoneNumber = (phoneNumber) => {
    // Remove all non-numeric characters from the input
    const numericPhoneNumber = phoneNumber.replace(/\D/g, '');

    // Check if the number starts with a country code
    if (numericPhoneNumber.startsWith('44')) {
        // Format the number with spaces
        return '+' + numericPhoneNumber.slice(0, 2) + ' ' + numericPhoneNumber.slice(2, 5) + ' ' +
            numericPhoneNumber.slice(5, 8) + ' ' + numericPhoneNumber.slice(8);
    } else {
        // If the number doesn't start with the expected country code, return it as is
        return phoneNumber;
    }
}
