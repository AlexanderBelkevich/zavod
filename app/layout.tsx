import Provider from "./provider";
import "./globals.css";
import { title } from "./docs";
export const metadata = { title: title() };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
