import { Header } from '../organisms/Header';
import { Footer } from '../organisms/Footer';

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-10">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
        </div>
    );
}
