
function EMIResult({ result }) {
    return (
        <div className="emi-result">
            <h2>EMI Summary</h2>

            <div>
                <h3>Monthly EMI</h3>
                <p>₹{result.emi.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                })}</p>
            </div>

            <div>
                <h3>Total Interest</h3>
                <p>₹{result.totalInterest.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                })}</p>
            </div>

            <div>
                <h3>Total Payment</h3>
                <p>₹{result.totalPayment.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                })}</p>
            </div>
        </div>
    );
}

export default EMIResult;
