import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                <Outlet />
            </main>
            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center text-gray-600 dark:text-gray-400">
                        <p>&copy; 2024 TechLearn. Tous droits réservés.</p>
                        <p className="mt-2 text-sm">
                            Plateforme d'apprentissage pour la robotique, programmation, cybersécurité et plus.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;

