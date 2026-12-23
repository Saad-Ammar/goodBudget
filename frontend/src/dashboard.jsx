import "./dashboard.css";
import Chatbot from "./Chatbot";
import { useState, useEffect } from "react";
import logo from "./assets/ic-mascot-sm.svg";
import icon from "./assets/fill-btn.svg";
import img from "./assets/eeba-happy-3-welcome.svg";
import plus_img from "./assets/add-txn-btn.svg";
function Dashboard({ onLogout, changePage, page }) {
  const [groceries] = useState("");
  const [gas, setGas] = useState("");
  const [savings, setSavings] = useState("");
  const [showPopup, setshowPopup] = useState(false);
  const [showFillPopup, setShowFillPopup] = useState(false);
  const [TotalBalance, setTotalBalance] = useState(0.0);
  const [showMonthly, setShowMonthly] = useState(true);
  const [ShowAnnual, setShowAnnual] = useState(true);
  const [Refresh, setRefresh] = useState(0);
  const [TotalIncome, setTotalIncome] = useState(0);
  const [TotalExpense, setTotalExpense] = useState(0);
  const [AvailableBalance, setAvailableBalance] = useState(0.0);
  const [Transaction, setTransaction] = useState([]);
  const [allocationData, setAllocationData] = useState([]);
  const [payee, setpayee] = useState("");
  const [amount, setamount] = useState("");
  const [type, settype] = useState("");
  const [envelope, setEnvelope] = useState("");
  const [transaction_date, settransaction_date] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [editingId, seteditingId] = useState(null);
  const [envelopes, setEnvelopes] = useState([]);
  const [showEnvelopePopup, setShowEnvelopePopup] = useState(false);
  const [newEnvelope, setNewEnvelope] = useState("");
  const [envelopeCategory, setEnvelopeCategory] = useState("Monthly");
  const [startingAllocation, setStartingAllocation] = useState("");
  const [fillAmounts, setFillAmounts] = useState({});
  const [username, setUsername] = useState("");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [showEditPopup, setShowEditPopup] = useState(false);

  function handlelogout() {
    localStorage.removeItem("messages");

    fetch("/logout", {
      method: "POST",
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.messege === "Logout successful") {
          onLogout();
        }
      });
  }

  useEffect(() => {
    function income() {
      fetch("/total-income", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setTotalIncome(result.total_income);
          setTotalBalance(result.total_income);
        });
    }

    income();
  }, [Refresh]);

  useEffect(() => {
    function expense() {
      fetch("/total-expense", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setTotalExpense(result.total_expense);
        });
    }

    expense();
  }, [Refresh]);

  useEffect(() => {
    function available_balance() {
      fetch("/available_balance", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setTotalBalance(result.available_balance);
          setAvailableBalance(result.available_balance);
        });
    }

    available_balance();
  }, [Refresh]);

  function handleSubmit(event) {
    event.preventDefault();

    fetch("/add_transaction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        payee: payee,
        amount: amount,
        type: type,
        transaction_date: transaction_date,
        envelope: envelope,
      }),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }

        throw new Error("Transaction add nahi hui");
      })
      .then((result) => {
        console.log(result);
        setRefresh((prev) => prev + 1);
        setpayee("");
        setamount("");
        settype("");
        settransaction_date("");
        setEnvelope("");
        setshowPopup(false);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }

  useEffect(() => {
    function get_transaction() {
      fetch("/get_transaction", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setTransaction(result);
        })
        .catch((error) => {
          console.log(error);
        });
    }

    get_transaction();
  }, [Refresh]);

  function delete_transaction() {
    const data = {
      id: selectedTransaction.id,
    };

    fetch("/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => response.json())
      .then((result) => {
        setRefresh((prev) => prev + 1);
        setShowDelete(false);
        setSelectedTransaction(null);
        setShowEditPopup(false);
        console.log(result.message);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }

  function update(event) {
    event.preventDefault();

    fetch("/update_transaction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingId,
        payee: payee,
        amount: amount,
        type: type,
        transaction_date: transaction_date,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Transaction update nahi hui");
        }

        return response.json();
      })
      .then((result) => {
        console.log(result.message);

        setIsEditing(false);
        seteditingId(null);
        setpayee("");
        setamount("");
        settype("");
        settransaction_date("");
        setShowEditPopup(false);
        setRefresh((prev) => prev + 1);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
  function allocation() {
    const allocationData = envelopes
      .map((item) => ({
        envelope_id: item.id,
        amount: fillAmounts[item.id] || "",
      }))
      .filter((item) => item.amount !== "");

    fetch("/allocate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(allocationData),
    })
      .then((response) => response.json())
      .then((result) => {
        console.log(result);

        setRefresh((prev) => prev + 1);
        setFillAmounts({});
        setShowFillPopup(false);
      })
      .catch((error) => console.log(error.message));
  }
  useEffect(() => {
    function get_alloacation() {
      fetch("/get_allocate", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setAllocationData(result);
        })
        .catch((error) => {
          console.log(error);
        });
    }

    get_alloacation();
  }, [Refresh]);
  const envelopeData = envelopes.map((item) => {
    const totalAmount = allocationData
      .filter((allocation) => allocation.envelope_id === item.id)
      .reduce((total, allocation) => total + Number(allocation.amount), 0);

    const totalExpense = Transaction.filter(
      (transaction) => transaction.envelope === item.name,
    ).reduce((total, transaction) => total + Number(transaction.amount), 0);

    const remainingAmount = totalAmount - totalExpense;

    return {
      id: item.id,
      envelope: item.name,
      category: item.category,
      totalAmount,
      totalExpense,
      remainingAmount,
    };
  });
  console.log("Envelopes:", envelopes);
  console.log("Envelope Data:", envelopeData);
  function post_envelope() {
    const envelope = {
      newEnvelope: newEnvelope,
      envelopeCategory: envelopeCategory,
      startingAllocation: startingAllocation,
    };
    fetch("/envelope", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(envelope),
    })
      .then((response) => response.json())
      .then((result) => {
        console.log(result);
        setShowEnvelopePopup(false);
        setNewEnvelope("");
        setEnvelopeCategory("Monthly");
        setStartingAllocation("");
        setRefresh((prev) => prev + 1);
      });
  }

  useEffect(() => {
    function get_envelope() {
      fetch("/get_envelope", {
        method: "GET",
      })
        .then((response) => response.json())
        .then((result) => {
          setEnvelopes(result);
        })
        .catch((error) => {
          console.log(error);
        });
    }

    get_envelope();
  }, [Refresh]);

  useEffect(() => {
    fetch("/user")
      .then((response) => response.json())
      .then((data) => {
        setUsername(data.username);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  const filteredTransactions = Transaction.filter((item) => {
    return item.payee.toLowerCase().includes(appliedSearch.toLowerCase());
  });
  return (
    <>
      <div id="body_div">
        <div className="top_div">
          <div className="header-logo">
            <a>
              <img id="img1" src={logo}></img>
            </a>
            <a onClick={() => setshowPopup(true)}>
              <img id="img2" src={plus_img}></img>
              Add Transaction
            </a>
            <a onClick={() => setShowFillPopup(true)}>
              <img src={icon}></img>
              Fill Envelopes
            </a>
          </div>
          <div id="nav_div">
            <div className="ul_div">
              <ul>
                <li>
                  <a onClick={() => changePage("dashboard")}>Home</a>
                </li>
                <li>
                  <a onClick={() => changePage("chatbot")}>Chatbot</a>
                </li>
                <li>
                  <a>Help</a>
                </li>
                <li>
                  <a>Learn</a>
                </li>
              </ul>
            </div>
            <div className="logout_div">
              <a onClick={handlelogout}>Logout</a>
            </div>
          </div>
        </div>

        {page === "chatbot" ? (
          <Chatbot />
        ) : (
          <>
            <div id="dashboard">
              <div className="envelope-container">
                <div className="envelope-tabs">
                  <button className="active-tab">Envelopes </button>
                  <button className="inactive-tab">Accounts </button>
                </div>

                <div className="envelope-total">
                  <div className="total-left">
                    <span className="arrow_icon">▶</span>
                    <strong>Total</strong>
                    <span className="dots"></span>
                    {TotalBalance && <strong>{TotalBalance}</strong>}
                  </div>
                  <button
                    className="add-edit-btn"
                    onClick={() => setShowEnvelopePopup(true)}
                  >
                    Add / Edit
                  </button>
                </div>

                <div className="envelope-content">
                  <div className="available-row">
                    <strong>Available 💨</strong>
                    {AvailableBalance && <strong>{AvailableBalance}</strong>}
                  </div>

                  <div className="envelope-group">
                    <h3>
                      <span
                        className="arrow_icon"
                        onClick={() => setShowMonthly(!showMonthly)}
                      >
                        {showMonthly ? "▼" : "▶"}
                      </span>{" "}
                      Monthly{" "}
                      <strong id="value">
                        {envelopeData
                          .filter((item) => item.category === "Monthly")
                          .reduce(
                            (total, item) => total + item.remainingAmount,
                            0,
                          )}
                      </strong>
                    </h3>

                    {showMonthly && (
                      <>
                        {envelopeData
                          .filter((item) => item.category === "Monthly")
                          .map((item) => (
                            <div className="envelope-item1" key={item.id}>
                              <div className="item-top">
                                <strong>✉ {item.envelope}</strong>
                                <div>
                                  <strong>{item.remainingAmount}</strong>
                                </div>
                              </div>

                              <div className="progress-bar1">
                                <div></div>
                              </div>
                            </div>
                          ))}
                      </>
                    )}
                  </div>

                  <div className="envelope-group annual">
                    <h3>
                      <span
                        className="arrow_icon"
                        onClick={() => setShowAnnual(!ShowAnnual)}
                      >
                        {ShowAnnual ? "▼" : "▶"}
                      </span>{" "}
                      Annual{" "}
                    </h3>

                    {ShowAnnual &&
                      envelopeData
                        .filter((item) => item.category === "Annual")
                        .map((item) => (
                          <div className="envelope-item3" key={item.id}>
                            <div className="item-top">
                              <strong>✉ {item.envelope}</strong>

                              <div>
                                <strong>{item.remainingAmount}</strong>
                              </div>
                            </div>

                            <div className="progress-bar3">
                              <div></div>
                            </div>
                          </div>
                        ))}
                  </div>
                </div>
              </div>
              <div className="cont_div">
                <div id="transaction_div1">
                  <img src={img}></img>
                  <div id="head1">
                    <h1>Hi,{username}</h1>
                    <p>Welcome to Goodbudget! We're glad you're here.</p>
                  </div>
                </div>
                <div id="transaction_div2">
                  <h2 id="head2">Transactions</h2>
                  <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  ></input>
                  <button
                    onClick={() => {
                      setAppliedSearch(search);
                      // setSearch("")
                      // setAppliedSearch("");
                    }}
                  >
                    Search
                  </button>

                  <div id="transaction_div3">
                    <table>
                      <thead>
                        <tr>
                          <th className="date">Date</th>
                          <th className="type">Type</th>
                          <th className="payee">Payee</th>
                          <th className="amount">Amount</th>
                          <th className="status">Status</th>
                        </tr>
                      </thead>
                      <tbody id="transaction_body">
                        {filteredTransactions.map((item) => (
                          <tr
                            key={item.id}
                            id="transaction_tr"
                            onClick={() => {
                              setSelectedTransaction(item);
                              setpayee(item.payee);
                              setamount(item.amount);
                              settype(item.type);
                              setEnvelope(item.envelope);
                              settransaction_date(item.transaction_date);
                              seteditingId(item.id);
                              setShowEditPopup(true);
                            }}
                          >
                            <td className="tr_date">{item.transaction_date}</td>
                            <td className="tr_type">{item.type}</td>
                            <td className="tr_payee">{item.payee}</td>
                            <td className="tr_amount">{item.amount}</td>
                            <td></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div id="footer_div">
              <p>
                © 2009-26 <a> Dayspring Partners |</a> <a> Terms |</a>{" "}
                <a> Privacy |</a> <a>Subscriptions & Refunds .</a>
              </p>
            </div>
          </>
        )}

        {showPopup && (
          <div className="popup-overlay" onClick={() => setshowPopup(false)}>
            <div className="popup" onClick={(event) => event.stopPropagation()}>
              <div className="popup-header">
                <h2>Add Transaction</h2>
                <button onClick={() => setshowPopup(false)}>×</button>
              </div>

              <label>Transaction Type</label>

              <div className="type-buttons">
                <button
                  className={type === "Income" ? "active" : ""}
                  onClick={() => settype("Income")}
                >
                  Income
                </button>
                <button
                  className={type === "Expense" ? "active" : ""}
                  onClick={() => settype("Expense")}
                >
                  Expense
                </button>
              </div>

              <label>Date</label>
              <input
                type="date"
                value={transaction_date}
                onChange={(event) => settransaction_date(event.target.value)}
              />

              <label>Payee</label>
              <input
                type="text"
                placeholder="Enter payee name"
                value={payee}
                onChange={(event) => setpayee(event.target.value)}
              />

              <label>Amount</label>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(event) => setamount(event.target.value)}
              />

              <label>Envelope</label>
              <select
                value={envelope}
                onChange={(event) => setEnvelope(event.target.value)}
              >
                <option value="">Select an envelope</option>
                {envelopes.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <div className="popup-footer">
                <button
                  className="cancel-btn"
                  onClick={() => setshowPopup(false)}
                >
                  Cancel
                </button>
                <button className="save-btn" onClick={handleSubmit}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        {showFillPopup && (
          <div className="fill-overlay" onClick={() => setShowFillPopup(false)}>
            <div
              className="fill-popup"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="fill-header">
                <h2>Fill Envelopes</h2>
                <button
                  className="fill-close"
                  onClick={() => setShowFillPopup(false)}
                >
                  ×
                </button>
              </div>

              <div className="available-box">
                <span>Available Balance</span>
                <h2>{AvailableBalance}</h2>
              </div>

              <div className="fill-content">
                <h3>Allocate Money</h3>

                {envelopes.map((item) => (
                  <div className="fill-row" key={item.id}>
                    <label>{item.name}</label>

                    <input
                      type="number"
                      placeholder="0.00"
                      value={fillAmounts[item.id] || ""}
                      onChange={(event) =>
                        setFillAmounts({
                          ...fillAmounts,
                          [item.id]: event.target.value,
                        })
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="fill-footer">
                <button
                  className="fill-cancel"
                  onClick={() => setShowFillPopup(false)}
                >
                  Cancel
                </button>
                <button className="fill-save" onClick={allocation}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        {/*  */}
        {showEnvelopePopup && (
          <div
            className="popup-overlay"
            onClick={() => setShowEnvelopePopup(false)}
          >
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              <h2>Add New Envelope</h2>

              <label>Envelope Name</label>
              <input
                type="text"
                placeholder="Enter envelope name"
                value={newEnvelope}
                onChange={(e) => setNewEnvelope(e.target.value)}
              />

              <label>Category</label>
              <select
                value={envelopeCategory}
                onChange={(e) => setEnvelopeCategory(e.target.value)}
              >
                <option>Monthly</option>
                <option>Annual</option>
              </select>

              <label>Starting Allocation</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={startingAllocation}
                onChange={(e) => setStartingAllocation(e.target.value)}
              />

              <button id="first_btn" onClick={post_envelope}>
                Add Envelope
              </button>
              <button
                id="second_btn"
                onClick={() => {
                  setShowEnvelopePopup(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/*  */}
        {showEditPopup && (
          <div
            className="popup-overlay"
            onClick={() => setShowEditPopup(false)}
          >
            <div className="popup" onClick={(event) => event.stopPropagation()}>
              <div className="popup-header">
                <h2>Edit Transaction</h2>
                <button onClick={() => setShowEditPopup(false)}>×</button>
              </div>

              <label>Transaction Type</label>

              <div className="type-buttons">
                <button
                  className={type === "Income" ? "active" : ""}
                  onClick={() => settype("Income")}
                >
                  Income
                </button>

                <button
                  className={type === "Expense" ? "active" : ""}
                  onClick={() => settype("Expense")}
                >
                  Expense
                </button>
              </div>

              <label>Date</label>
              <input
                type="date"
                value={transaction_date}
                onChange={(event) => settransaction_date(event.target.value)}
              />

              <label>Payee</label>
              <input
                type="text"
                value={payee}
                onChange={(event) => setpayee(event.target.value)}
              />

              <label>Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(event) => setamount(event.target.value)}
              />

              <label>Envelope</label>
              <select
                value={envelope}
                onChange={(event) => setEnvelope(event.target.value)}
              >
                <option value="">Select an envelope</option>

                {envelopes.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <div className="popup-footer">
                <button
                  className="cancel-btn"
                  onClick={() => setShowEditPopup(false)}
                >
                  Cancel
                </button>

                <button className="save-btn" onClick={update}>
                  Update
                </button>

                <button className="cancel-btn" onClick={delete_transaction}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export default Dashboard;
