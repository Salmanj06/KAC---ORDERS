export default function Dashboard() {
  const orders = [
    { id: 'ORD-001', customer: 'Aisha', amount: '₹450', status: 'Pending' },
    { id: 'ORD-002', customer: 'Rahul', amount: '₹1200', status: 'Completed' },
  ]

  return (
    <div className="container">
      <aside className="sidebar">
        <h1>KAC Studio</h1>
        <p>Kuppies and Colours</p>

        <nav>
          <button>Dashboard</button>
          <button>Orders</button>
          <button>Reports</button>
          <button>Settings</button>
        </nav>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h2>Business Dashboard</h2>
            <p>Manage your business orders easily.</p>
          </div>

          <button className="primary-btn">+ Add Order</button>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Orders</h3>
            <p>128</p>
          </div>

          <div className="card">
            <h3>Pending</h3>
            <p>23</p>
          </div>

          <div className="card">
            <h3>Revenue</h3>
            <p>₹45,780</p>
          </div>
        </section>

        <section className="table-section">
          <h3>Recent Orders</h3>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.amount}</td>
                  <td>{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  )
}