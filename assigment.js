function checkEntry(age, isVIP) {
    // Rule 1
    if (isVIP === true) {
        return "Access Granted: Welcome VIP!";
    }

    // Rule 2
    if (age < 21) {
        return "Access Denied: Too young!";
    }

    // Rule 3
    return "Access Granted: Enjoy the night!";
}
