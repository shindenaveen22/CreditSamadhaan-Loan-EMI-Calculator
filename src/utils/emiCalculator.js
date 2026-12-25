
export const calculateEMI = (principal, annualRate, tenureMonths) => {
    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = tenureMonths;

    if (monthlyRate === 0) {
        return principal / numberOfMonths;
    }

    const emi =
        (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, numberOfMonths)) /
        (Math.pow(1 + monthlyRate, numberOfMonths) - 1);

    return emi;
};
