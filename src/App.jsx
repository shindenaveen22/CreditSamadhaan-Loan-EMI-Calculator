
import { useState } from "react";
import LoanForm from "./components/LoanForm";
import EMIResult from "./components/EMIResult";
import { calculateEMI } from "./utils/emiCalculator";

function App() {
  const [result, setResult] = useState(null);

  const handleCalculate = ({ amount, interest, tenureMonths }) => {
    const emi = calculateEMI(amount, interest, tenureMonths);
    const totalPayment = emi * tenureMonths;
    const totalInterest = totalPayment - amount;

    setResult({
      emi,
      totalInterest,
      totalPayment,
    });
  };

  return (
    <div className="app">
      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan payments easily.</p>

      <LoanForm onCalculate={handleCalculate} />

      {result && <EMIResult result={result} />}
    </div>
  );
}

export default App;
