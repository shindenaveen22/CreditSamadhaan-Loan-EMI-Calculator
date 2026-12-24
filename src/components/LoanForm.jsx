
import { useState } from "react";

function LoanForm({ onCalculate }) {
    const [amount, setAmount] = useState("");
    const [interest, setInterest] = useState("");
    const [tenure, setTenure] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0 ||
            !Number.isFinite(Number(interest)) ||
            Number(interest) < 0 ||
            Number(interest) > 100 ||
            !Number.isFinite(Number(tenure)) ||
            Number(tenure) <= 0 ||
            Number(tenure) > 30
        ) {
            alert("Please enter valid loan details.");
            return;
        }

        onCalculate({
            amount: Number(amount),
            interest: Number(interest),
            tenure: Number(tenure),
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>Loan Amount (₹)</label>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter loan amount"
                min="1"
                required
            />

            <label>Annual Interest Rate (%)</label>
            <input
                type="number"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                placeholder="Enter interest rate"
                min="0"
                step="0.01"
                required
            />

            <label>Loan Tenure (Years)</label>
            <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                placeholder="Enter tenure in years"
                min="1"
                required
            />

            <button type="submit">Calculate EMI</button>
        </form>
    );
}

export default LoanForm;
