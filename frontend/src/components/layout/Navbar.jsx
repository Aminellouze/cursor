import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaGraduationCap, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = () => {
    const { isAuthenticated, profile, logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 text-primary-600 dark:text-primary-400">
                        <FaGraduationCap className="text-3xl" />
                        <span className="text-xl font-display font-bold">TechLearn</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/courses" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                            Cours
                        </Link>
                        
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                    Dashboard
                                </Link>
                                
                                {profile?.role === 'instructor' || profile?.role === 'admin' ? (
                                    <Link to="/instructor" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                        Enseigner
                                    </Link>
                                ) : null}
                                
                                <div className="relative group">
                                    <button className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                        {profile?.avatar_url ? (
                                            <img src={profile.avatar_url} alt={profile.full_name} className="w-8 h-8 rounded-full" />
                                        ) : (
                                            <FaUserCircle className="text-2xl" />
                                        )}
                                        <span>{profile?.full_name}</span>
                                    </button>
                                    
                                    {/* Dropdown */}
                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                        <Link to="/dashboard" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                                            Mon profil
                                        </Link>
                                        <Link to="/dashboard/certificates" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                                            Mes certificats
                                        </Link>
                                        <hr className="my-2 border-gray-200 dark:border-gray-700" />
                                        <button
                                            onClick={logout}
                                            className="w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                                        >
                                            Déconnexion
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                    Connexion
                                </Link>
                                <Link to="/signup" className="btn btn-primary">
                                    Inscription
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-gray-700 dark:text-gray-300"
                    >
                        {mobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 space-y-3">
                        <Link to="/courses" className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                            Cours
                        </Link>
                        
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                                    Dashboard
                                </Link>
                                {(profile?.role === 'instructor' || profile?.role === 'admin') && (
                                    <Link to="/instructor" className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                                        Enseigner
                                    </Link>
                                )}
                                <button
                                    onClick={logout}
                                    className="block w-full text-left text-red-600 dark:text-red-400"
                                >
                                    Déconnexion
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                                    Connexion
                                </Link>
                                <Link to="/signup" className="block btn btn-primary w-full text-center">
                                    Inscription
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

