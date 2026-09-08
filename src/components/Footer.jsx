import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, Mail, MapPin, Phone, Users } from 'lucide-react';
import API_BASE_URL from '../config';
import dpiitLogo from '../assets/DPIIT lOGO.png';
import msmeLogo from '../assets/MSME Logo.png';

const Footer = () => {
    const [totalVisitors, setTotalVisitors] = useState(0);

    useEffect(() => {
        // Fetch total visitors from DB
        const fetchTotalVisitors = async () => {
            try {
                const hasVisited = sessionStorage.getItem('hasVisited');
                let endpoint = `${API_BASE_URL}/visitors/count`; // default to just fetch count

                if (!hasVisited) {
                    endpoint = `${API_BASE_URL}/visitors`; // increment if new session
                }

                const response = await fetch(endpoint);
                const data = await response.json();
                setTotalVisitors(data.totalVisitors);

                if (!hasVisited && data.totalVisitors > 0) {
                    sessionStorage.setItem('hasVisited', 'true');
                }
            } catch (error) {
                console.error('Error fetching total visitors:', error);
            }
        };
        fetchTotalVisitors();
    }, []);

    return (
        <footer className="bg-navy-950 pt-20 pb-32 border-t border-white/5 text-gray-400">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* Brand */}
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-bold text-white mb-4">Channel <span className="text-teal-500">8</span> Network</h2>
                    <p className="mb-6 max-w-md text-sm leading-relaxed">
                        A dynamic digital media and content broadcasting company delivering credible, engaging, and informative stories across multiple digital platforms.
                    </p>
                    <div className="flex gap-4">
                        {[
                            { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61583259411504" },
                            { Icon: Youtube, href: "https://www.youtube.com/@Channel8network" },
                            { Icon: Instagram, href: "https://www.instagram.com/channel8_network/" }
                        ].map(({ Icon, href }, i) => (
                            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-teal-500 text-navy-900 flex items-center justify-center hover:bg-white/5 hover:text-white transition-all">
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center gap-6 p-4 bg-white/5 rounded-xl border border-white/10 w-fit">
                        <img src={dpiitLogo} alt="DPIIT Logo" className="h-10 object-contain" />
                        <div className="w-px h-10 bg-white/10"></div>
                        <img src={msmeLogo} alt="MSME Logo" className="h-10 object-contain" />
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-white font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        {[
                            { name: 'About Us', path: '/about' },
                            { name: 'Our Channels', path: '/platforms' },
                            { name: 'Advertise', path: '/contact' },
                            { name: 'Privacy Policy', path: '#' },
                            { name: 'Terms & Conditions', path: '#' }
                        ].map((item) => (
                            <li key={item.name}>
                                <Link to={item.path} className="hover:text-teal-400 transition-colors">
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-white font-bold mb-4">Contact</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3"><Mail size={16} /> hello@channel8network.online</li>
                        <li className="flex items-center gap-3"><Phone size={16} /> +91 7075 782 798</li>
                        <li className="flex items-start gap-3"><MapPin size={16} className="mt-1 flex-shrink-0" /> <span>Mahaveer Radiance, Near Madhapur metro station, CBI Colony, Hyderabad, Telangana 500081</span></li>
                    </ul>
                </div>
            </div>

            <div className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8 px-6 max-w-7xl mx-auto">
                <div className="text-xs text-center md:text-left mb-4 md:mb-0">
                    © 2026 Channel 8 Network. All rights reserved.
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-cyan-400 font-medium bg-cyan-500/10 px-4 py-2 rounded-full border border-cyan-500/20">
                        <Users size={16} />
                        <span>Total Visitors: {totalVisitors > 0 ? totalVisitors.toLocaleString() : '...'}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
