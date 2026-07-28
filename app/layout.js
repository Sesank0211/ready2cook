import "./globals.css";

export const metadata = {
  title: "Ready2Cook - Turn what you have into something delicious",
  description: "Enter ingredients available in your kitchen to generate quick and delicious recipes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          {children}
          <footer className="app-footer">
            <p>Ready2Cook &bull; Smart Kitchen Assistant &bull; Internship Submission</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
