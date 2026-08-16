export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} Patrick — Built with React, passion &amp;
          a lot of coffee.
        </p>
        <p>
          <a href="#home">Back to top ↑</a>
        </p>
      </div>
    </footer>
  )
}
