import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ShopFlow. Barcha huquqlar himoyalangan.</span>
      </div>
    </footer>
  );
}