
import { useState } from "react";

const initialValues = {
  amount: "500000",
  interest: "8.5",
  tenure: "5",
};

const CalculatorPage = () => {
  const [amount, setAmount] = useState(initialValues.amount);
  const [interest, setInterest] = useState(initialValues.interest);
  const [tenure, setTenure] = useState(initialValues.tenure);

  // Validation
  const errors = {
    amount:
      amount.trim() === ""
        ? "Loan amount is required."
        : !Number.isFinite(Number(amount)) || Number(amount) <= 0
        ? "Loan amount must be greater than zero."
        : Number(amount) > 10000000
        ? "Maximum loan amount is ₹1 crore."
        : "",

    interest:
      interest.trim() === ""
        ? "Interest rate is required."
        : !Number.isFinite(Number(interest)) ||
          Number(interest) < 0 ||
          Number(interest) > 30
        ? "Interest rate must be between 0% and 30%."
        : "",

    tenure:
      tenure.trim() === ""
        ? "Loan tenure is required."
        : !Number.isInteger(Number(tenure)) ||
          Number(tenure) < 1 ||
          Number(tenure) > 30
        ? "Tenure must be a whole number between 1 and 30."
        : "",
  };

  const isValid = !Object.values(errors).some(Boolean);

  // EMI Calculation
  // Declare these variables outside the if block
  // so they can also be accessed inside JSX.
  const P = Number(amount);
  const r = Number(interest) / 12 / 100;
  const n = Number(tenure) * 12;

  let emi = 0;
  let totalInterest = 0;
  let totalPayment = 0;
  let principalPercentage = 0;
  let interestPercentage = 0;

  if (isValid) {
    emi =
      r === 0
        ? P / n
        : (P * r * Math.pow(1 + r, n)) /
          (Math.pow(1 + r, n) - 1);

    totalPayment = emi * n;
    totalInterest = totalPayment - P;

    principalPercentage = (P / totalPayment) * 100;
    interestPercentage = (totalInterest / totalPayment) * 100;
  }

  // Currency formatter
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  // Keep slider values within their permitted ranges
  const sliderValue = (value, min, max) => {
    const number = Number(value);

    if (!Number.isFinite(number)) return min;

    return Math.min(max, Math.max(min, number));
  };

  // Reset all fields
  const handleReset = () => {
    setAmount(initialValues.amount);
    setInterest(initialValues.interest);
    setTenure(initialValues.tenure);
  };

  return (
    <div className="min-h-screen bg-[#0b1020] flex items-center justify-center p-4 sm:p-6 lg:p-10">

      <div className="w-full max-w-6xl bg-[#151d32] rounded-3xl shadow-2xl border border-slate-700 overflow-hidden">

        {/* Header */}
        <div className="px-5 sm:px-8 lg:px-10 py-7 border-b border-slate-700">

          <div className="flex flex-wrap justify-between items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-violet-600 flex items-center justify-center text-white text-2xl font-bold">
                ₹
              </div>

              <div>
                <h2 className="text-white font-bold text-xl">
                  AKS Loan Calculator
                </h2>

                <p className="text-slate-400 text-xs">
                  Smart Financial Planning
                </p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-lg border border-slate-600 text-slate-300 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition duration-300 text-sm font-medium"
            >
              ↻ Reset Calculator
            </button>

          </div>

          <div className="mt-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Loan EMI Calculator
            </h1>

            <p className="text-slate-400 text-sm mt-2">
              Calculate your monthly payments and manage your finances.
            </p>
          </div>

        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-5 sm:p-8 lg:p-10">

          {/* LEFT: INPUT SECTION */}
          <div>

            <h2 className="text-white text-lg font-semibold mb-7">
              Loan Details
            </h2>

            {/* Loan Amount */}
            <div className="mb-8">

              <div className="flex justify-between items-center mb-3">
                <label className="text-slate-300 text-sm font-medium">
                  Loan Amount
                </label>

                <span className="text-violet-400 font-semibold text-sm">
                  {formatCurrency(Number(amount) || 0)}
                </span>
              </div>

              <div className="flex items-center bg-[#0b1020] border border-slate-700 rounded-xl px-4 focus-within:border-violet-500">

                <span className="text-violet-400 font-bold mr-3">
                  ₹
                </span>

                <input
                  type="number"
                  min="1"
                  max="10000000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full py-3 bg-transparent text-white outline-none"
                  placeholder="Enter loan amount"
                />

              </div>

              <input
                type="range"
                min="10000"
                max="10000000"
                step="10000"
                value={sliderValue(amount, 10000, 10000000)}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full mt-5 accent-violet-500 cursor-pointer"
                aria-label="Loan amount slider"
              />

              <div className="flex justify-between text-xs text-slate-500">
                <span>₹10,000</span>
                <span>₹1 Crore</span>
              </div>

              {errors.amount && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.amount}
                </p>
              )}

            </div>

            {/* Interest Rate */}
            <div className="mb-8">

              <div className="flex justify-between items-center mb-3">
                <label className="text-slate-300 text-sm font-medium">
                  Interest Rate (Annual)
                </label>

                <span className="text-violet-400 font-semibold text-sm">
                  {interest === "" ? "—" : `${interest}%`}
                </span>
              </div>

              <div className="flex items-center bg-[#0b1020] border border-slate-700 rounded-xl px-4 focus-within:border-violet-500">

                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.1"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full py-3 bg-transparent text-white outline-none"
                  placeholder="Enter interest rate"
                />

                <span className="text-violet-400 font-bold">
                  %
                </span>

              </div>

              <input
                type="range"
                min="0"
                max="30"
                step="0.1"
                value={sliderValue(interest, 0, 30)}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full mt-5 accent-violet-500 cursor-pointer"
                aria-label="Interest rate slider"
              />

              <div className="flex justify-between text-xs text-slate-500">
                <span>0%</span>
                <span>30%</span>
              </div>

              {errors.interest && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.interest}
                </p>
              )}

            </div>

            {/* Loan Tenure */}
            <div className="mb-6">

              <div className="flex justify-between items-center mb-3">
                <label className="text-slate-300 text-sm font-medium">
                  Loan Tenure
                </label>

                <span className="text-violet-400 font-semibold text-sm">
                  {tenure === "" ? "—" : `${tenure} Years`}
                </span>
              </div>

              <div className="flex items-center bg-[#0b1020] border border-slate-700 rounded-xl px-4 focus-within:border-violet-500">

                <input
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  className="w-full py-3 bg-transparent text-white outline-none"
                  placeholder="Enter tenure"
                />

                <span className="text-violet-400 font-bold">
                  Years
                </span>

              </div>

              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={sliderValue(tenure, 1, 30)}
                onChange={(e) => setTenure(e.target.value)}
                className="w-full mt-5 accent-violet-500 cursor-pointer"
                aria-label="Loan tenure slider"
              />

              <div className="flex justify-between text-xs text-slate-500">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>

              {errors.tenure && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.tenure}
                </p>
              )}

            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Adjust the input fields or drag the sliders to calculate
              your EMI instantly.
            </p>

          </div>

          {/* RIGHT: RESULTS SECTION */}
          <div className="flex flex-col gap-5">

            {/* EMI Card */}
            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl p-6 sm:p-8 shadow-lg shadow-violet-900/20">

              <p className="text-violet-100 text-sm font-medium tracking-wide">
                YOUR MONTHLY EMI
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 break-words">
                {isValid ? formatCurrency(emi) : "—"}
              </h2>

              <p className="text-violet-200 text-sm mt-3">
                {isValid
                  ? `For ${n} monthly payments`
                  : "Enter valid details to calculate"}
              </p>

            </div>

            {/* Summary Card */}
            <div className="bg-[#0b1020] border border-slate-700 rounded-2xl p-6">

              <h3 className="text-white font-semibold mb-5">
                Payment Summary
              </h3>

              <div className="space-y-5">

                <div className="flex justify-between items-center gap-3">
                  <span className="text-slate-400 text-sm">
                    Principal Amount
                  </span>

                  <strong className="text-white text-sm">
                    {isValid ? formatCurrency(P) : "—"}
                  </strong>
                </div>

                <div className="flex justify-between items-center gap-3">
                  <span className="text-slate-400 text-sm">
                    Total Interest
                  </span>

                  <strong className="text-violet-400 text-sm">
                    {isValid ? formatCurrency(totalInterest) : "—"}
                  </strong>
                </div>

                <div className="h-px bg-slate-700"></div>

                <div className="flex justify-between items-center gap-3">
                  <span className="text-slate-300 font-medium text-sm">
                    Total Payment
                  </span>

                  <strong className="text-emerald-400 text-sm">
                    {isValid ? formatCurrency(totalPayment) : "—"}
                  </strong>
                </div>

              </div>

            </div>

            {/* Loan Breakdown Pie Chart */}
            <div className="bg-[#0b1020] border border-slate-700 rounded-2xl p-6">

              <h3 className="text-white font-semibold mb-6">
                Loan Breakdown
              </h3>

              {isValid ? (

                <div className="flex flex-col sm:flex-row items-center justify-around gap-6">

                  {/* CSS Pie Chart */}
                  <div
                    className="relative w-40 h-40 rounded-full shrink-0"
                    style={{
                      background: `conic-gradient(
                        #8b5cf6 0% ${principalPercentage}%,
                        #22c55e ${principalPercentage}% 100%
                      )`,
                    }}
                    role="img"
                    aria-label={`Principal ${principalPercentage.toFixed(1)} percent, interest ${interestPercentage.toFixed(1)} percent`}
                  >

                    <div className="absolute inset-5 bg-[#0b1020] rounded-full flex flex-col items-center justify-center">

                      <span className="text-slate-400 text-xs">
                        Total
                      </span>

                      <span className="text-white text-sm font-bold text-center">
                        {formatCurrency(totalPayment)}
                      </span>

                    </div>

                  </div>

                  {/* Chart Legend */}
                  <div className="space-y-5 w-full sm:w-auto">

                    <div>

                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-violet-500"></span>

                        <span className="text-slate-300 text-sm">
                          Principal
                        </span>
                      </div>

                      <p className="text-white font-semibold ml-5 mt-1">
                        {formatCurrency(P)}
                      </p>

                      <p className="text-slate-500 text-xs ml-5">
                        {principalPercentage.toFixed(1)}% of total
                      </p>

                    </div>

                    <div>

                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>

                        <span className="text-slate-300 text-sm">
                          Interest
                        </span>
                      </div>

                      <p className="text-white font-semibold ml-5 mt-1">
                        {formatCurrency(totalInterest)}
                      </p>

                      <p className="text-slate-500 text-xs ml-5">
                        {interestPercentage.toFixed(1)}% of total
                      </p>

                    </div>

                  </div>

                </div>

              ) : (

                <p className="text-slate-500 text-sm text-center py-8">
                  Enter valid loan details to view the breakdown.
                </p>

              )}

            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 px-5 py-5 text-center">

          <p className="text-slate-500 text-xs">
            © 2026 AKS Calculator | Smart Loan Planning
          </p>

        </div>

      </div>

    </div>
  );
};

export default CalculatorPage;
