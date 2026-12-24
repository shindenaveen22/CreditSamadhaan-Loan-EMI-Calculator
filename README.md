# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React.js and Vite. It helps users calculate their monthly loan EMI, total interest, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly loan EMI.
- Display total interest payable.
- Display total repayment amount.
- Supports 0% interest calculations.
- Input validation for loan details.
- Responsive design for desktop and mobile devices.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:
- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly instalments

## Installation and Setup

1. Clone the repository:

   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Navigate to the project folder:

   `cd CreditSamadhaan-Loan-EMI-Calculator`

3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

## Project Structure

```text
src/
├── components/
│   ├── LoanForm.jsx
│   └── EMIResult.jsx
├── utils/
│   └── emiCalculator.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Author

Naveen Kumar

MCA Graduate | Aspiring Frontend Developer

GitHub: https://github.com/shindenaveen22

Portfolio: https://my-portfolio-gamma-dusky-45.vercel.app