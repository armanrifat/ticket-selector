import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const App = () => {
  //  Ticket data
  const [tickets, setTickets] = useState([
    {
      id: 1,
      title: "Login Issue",
      description: "User cannot login to dashboard.",
      customer: "John Doe",
      priority: "High",
      status: "Pending",
      createdAt: "2025-10-16",
    },
    {
      id: 2,
      title: "Payment Failure",
      description: "Payment not processed for order #1001",
      customer: "Sarah Lee",
      priority: "Medium",
      status: "Pending",
      createdAt: "2025-10-15",
    },
    {
      id: 3,
      title: "Slow Website",
      description: "Website takes too long to load.",
      customer: "Alex Khan",
      priority: "Low",
      status: "Pending",
      createdAt: "2025-10-14",
    },
  ]);

  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  // 🎯 Add to progress
  const handleAddToProgress = (ticket) => {
    if (!inProgress.some((t) => t.id === ticket.id)) {
      setInProgress([...inProgress, ticket]);
      setTickets(tickets.filter((t) => t.id !== ticket.id));
      toast.info(`"${ticket.title}" added to In Progress`);
    } else {
      toast.warning("Already in progress!");
    }
  };

  //  Complete task
  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter((t) => t.id !== ticket.id));
    setResolved([...resolved, ticket]);
    toast.success(`"${ticket.title}" marked as Resolved!`);
  };

  return (
    <div className="app">
      {/*  Navbar */}
      <nav className="navbar">
        <h1> Ticket System</h1>
        <div>
          <button className="btn">New Ticket</button>
        </div>
      </nav>

      {/*  Banner */}
      <section className="banner">
        <h2>Ticket Dashboard</h2>
        <div className="counts">
          <p> In Progress: {inProgress.length}</p>
          <p> Resolved: {resolved.length}</p>
        </div>
      </section>

      {/* 🧩 Main Section */}
      <main className="main-section">
        {/* Left - Tickets */}
        <div className="ticket-list">
          <h3>Customer Tickets</h3>
          {tickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h4>{ticket.title}</h4>
              <p>{ticket.description}</p>
              <p> {ticket.customer}</p>
              <p> Priority: {ticket.priority}</p>
              <p className="date"> {ticket.createdAt}</p>
              <button onClick={() => handleAddToProgress(ticket)} className="btn">
                Add to Progress
              </button>
            </div>
          ))}
        </div>

        {/* Right - Task Status */}
        <div className="task-status">
          <h3>In Progress</h3>
          {inProgress.length === 0 ? (
            <p>No tasks in progress</p>
          ) : (
            inProgress.map((task) => (
              <div key={task.id} className="progress-card">
                <p>{task.title}</p>
                <button
                  onClick={() => handleComplete(task)}
                  className="complete-btn"
                >
                  Complete
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      {/*  Footer */}
      <footer className="footer">
        <p>© 2025 Ticket System | Built with by Arman</p>
      </footer>

      <ToastContainer position="top-right" autoClose={1500} />
    </div>
  );
};

export default App;