export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Abishek Kumar Mandal.
        All rights reserved.
      </p>

      <p>Designed & built with Next.js and TypeScript.</p>
    </footer>
  );
}