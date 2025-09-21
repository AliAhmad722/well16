export default function Page() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#dc2626" }}>🍔 My Food Website</h1>
      <img
        src="https://via.placeholder.com/400x200?text=Delicious+Food"
        alt="Food Example"
        style={{ margin: "20px auto", borderRadius: "8px" }}
      />
      <p style={{ fontSize: "16px", color: "#374151" }}>
        Welcome to my food website!  
        Here you will find tasty dishes, healthy meals, and future food trends.
      </p>

      <h2 style={{ marginTop: "20px", color: "#16a34a" }}>Popular Foods</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>🍕 Pizza</li>
        <li>🍔 Burger</li>
        <li>🍣 Sushi</li>
        <li>🥗 Salad</li>
        <li>🍩 Donuts</li>
      </ul>

      <h2 style={{ marginTop: "20px", color: "#2563eb" }}>Healthy Options</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>🥦 Steamed Vegetables</li>
        <li>🐟 Grilled Fish</li>
        <li>🍎 Fresh Fruits</li>
        <li>🥛 Low Fat Milk</li>
      </ul>

      <footer style={{ marginTop: "30px", fontSize: "14px", color: "#6b7280" }}>
        © {new Date().getFullYear()} My Food Website
      </footer>
    </main>
  )
}
