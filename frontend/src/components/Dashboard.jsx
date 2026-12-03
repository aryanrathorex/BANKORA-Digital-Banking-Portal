import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    const accountId = localStorage.getItem("accountId");
    const [account, setAccount] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");

    const loadData = async () => {
        if (!accountId) {
            navigate("/login");
            return;
        }

        try {
            const accountResponse = await fetch(`http://localhost:8080/api/accounts/${accountId}`);
            const accountData = await accountResponse.json();

            if (!accountResponse.ok) {
                localStorage.removeItem("accountId");
                navigate("/login");
                return;
            }

            const transactionResponse = await fetch(`http://localhost:8080/api/accounts/${accountId}/transactions`);
            const transactionData = await transactionResponse.json();

            setAccount(accountData);
            setTransactions(transactionData);
        } catch {
            setMessage("Unable to connect to server");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleTransaction = async (type) => {
        if (!amount || Number(amount) <= 0) {
            setMessage("Enter a valid amount");
            return;
        }

        setMessage("");

        try {
            const response = await fetch(`http://localhost:8080/api/accounts/${accountId}/${type}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: Number(amount) })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Transaction failed");
                return;
            }

            setAmount("");
            setMessage(`${type === "deposit" ? "Deposit" : "Withdrawal"} successful`);
            loadData();
        } catch {
            setMessage("Unable to connect to server");
        }
    };

    const logout = () => {
        localStorage.removeItem("accountId");
        navigate("/login");
    };

    if (!account) {
        return <div className="page-center"><p>Loading...</p></div>;
    }

    return (
        <div className="dashboard">
            <div className="topbar">
                <h1>BANKORA Dashboard</h1>
                <button onClick={logout}>Logout</button>
            </div>

            <div className="account-grid">
                <div className="card info-card">
                    <h2>Account Details</h2>
                    <p><strong>Name:</strong> {account.name}</p>
                    <p><strong>Email:</strong> {account.email}</p>
                    <p><strong>Phone:</strong> {account.phone}</p>
                    <p><strong>Account Number:</strong> {account.accountNumber}</p>
                </div>

                <div className="card balance-card">
                    <h2>Current Balance</h2>
                    <p className="balance">₹ {account.balance.toFixed(2)}</p>
                </div>
            </div>

            <div className="card transaction-box">
                <h2>Deposit / Withdraw</h2>
                <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="1"
                />
                <button onClick={() => handleTransaction("deposit")}>Deposit</button>
                <button onClick={() => handleTransaction("withdraw")}>Withdraw</button>

                {message && <p className="message">{message}</p>}
            </div>

            <div className="card">
                <h2>Transaction History</h2>

                {transactions.length === 0 ? (
                    <p>No transactions found.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Balance</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {transactions.map((transaction) => (
                                <tr key={transaction.id}>
                                    <td>{transaction.type}</td>
                                    <td>₹ {transaction.amount.toFixed(2)}</td>
                                    <td>₹ {transaction.balance.toFixed(2)}</td>
                                    <td>{new Date(transaction.date).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Dashboard;