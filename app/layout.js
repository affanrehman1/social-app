import { Poppins } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-poppins',
});

export const metadata = {
    title: 'Mini Social',
    description: 'A mini social media app',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={poppins.className}>
                <div className="layout-container">
                    <Sidebar />
                    <main className="main-content">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
