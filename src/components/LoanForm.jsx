
import { useState } from "react";

function LoanForm({ onCalculate }) {
    const [amount, setAmount] = useState("");
    const [interest, setInterest] = useState("");
    const [tenure, setTenure] = useState("");
    const [tenureUnit, setTenureUnit] = useState("years");

    const handleTenureUnitChange = (unit) => {
        if (tenure !== "" && Number.isFinite(Number(tenure))) {
            const convertedTenure =
                unit === "months"
                    ? Number(tenure) * 12
                    : Number(tenure) / 12;

            setTenure(String(Number(convertedTenure.toFixed(2))));
        }
        setTenureUnit(unit);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const tenureNumber = Number(tenure);
        const tenureInMonths =
            tenureUnit === "years" ? tenureNumber * 12 : tenureNumber;
        const maximumTenure =
            tenureUnit === "years" ? 30 : 360;

        if (
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0 ||
            !Number.isFinite(Number(interest)) ||
            Number(interest) < 0 ||
            Number(interest) > 100 ||
            !Number.isFinite(tenureNumber) ||
            tenureNumber <= 0 ||
            tenureNumber > maximumTenure ||
            (tenureUnit === "months" && !Number.isInteger(tenureNumber))
        ) {
            alert("Please enter valid loan details.");
            return;
        }

        onCalculate({
            amount: Number(amount),
            interest: Number(interest),
            tenureMonths: tenureInMonths,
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

            <label>Loan Tenure</label>
            <div className="tenure-input">
                <input
                    type="number"
                    value={tenure}
                    onChange={(e) => setTenure(e.target.value)}
                    placeholder={
                        tenureUnit === "years"
                            ? "Enter tenure in years"
                            : "Enter tenure in months"
                    }
                    min="1"
                    max={tenureUnit === "years" ? "30" : "360"}
                    step={tenureUnit === "months" ? "1" : "any"}
                    required
                />
                <div className="tenure-unit" aria-label="Loan tenure unit">
                    <label>
                        <input
                            type="radio"
                            name="tenure-unit"
                            value="years"
                            checked={tenureUnit === "years"}
                            onChange={() => handleTenureUnitChange("years")}
                        />
                        Years
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="tenure-unit"
                            value="months"
                            checked={tenureUnit === "months"}
                            onChange={() => handleTenureUnitChange("months")}
                        />
                        Months
                    </label>
                </div>
            </div>

            <button type="submit">Calculate EMI</button>
        </form>
    );
}

export default LoanForm;
