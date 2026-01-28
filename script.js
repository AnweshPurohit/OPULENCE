const { useState, useEffect } = React;
const html = htm.bind(React.createElement);

// --- Icons ---
const Icons = {
    Menu: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>`,
    X: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    Search: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    ShoppingBag: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
    Sun: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    Moon: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    User: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    Github: () => html`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`
};

// --- Components ---

// --- Components ---

function AuthModal({ isOpen, onClose, onLogin, onSignUp }) {
    if (!isOpen) return null;

    return html`
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <!-- Backdrop -->
            <div 
                onClick=${onClose}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
            ></div>
            
            <!-- Modal Content -->
            <div className="relative w-full max-w-md bg-cream/10 dark:bg-charcoal/10 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 shadow-2xl p-12 overflow-hidden animate-[slideUp_0.5s_ease-out]">
                <!-- Decorative Glow -->
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-gold-500/20 rounded-full blur-[60px]"></div>
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-gold-500/10 rounded-full blur-[60px]"></div>

                <div className="relative z-10 flex flex-col items-center gap-8">
                    <div className="text-center">
                        <img src="./assets/opulence_logo_transparent.png" alt="Opulence" className="h-12 w-auto mx-auto mb-6 opacity-80" />
                        <h2 className="font-serif text-4xl text-charcoal dark:text-white mb-2 tracking-widest uppercase">OPULENCE</h2>
                        <p className="text-gold-500 uppercase tracking-[0.2em] text-[10px]">Join our eternal archive</p>
                    </div>

                    <div className="w-full space-y-3 px-8">
                        <button 
                            onClick=${onLogin}
                            className="w-full py-2.5 bg-gold-500 text-cream dark:text-obsidian text-xs font-semibold tracking-widest hover:bg-gold-300 transition-all duration-300 hover:scale-[1.02] rounded-full shadow-lg"
                        >
                            LOGIN
                        </button>
                        <button 
                            onClick=${onSignUp}
                            className="w-full py-2.5 bg-transparent border border-charcoal/20 dark:border-white/20 text-charcoal dark:text-white text-xs font-semibold tracking-widest hover:border-gold-500 hover:text-gold-500 transition-all duration-300 hover:scale-[1.02] rounded-full"
                        >
                            SIGN UP
                        </button>
                    </div>

                    <button 
                        onClick=${onClose}
                        className="text-charcoal/40 dark:text-white/40 hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px] font-medium"
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        </div>
    `;
}

function LoginPage({ onBack, onNavigateToSignUp }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return html`
        <section className="relative min-h-screen flex items-center justify-center p-6 bg-cream dark:bg-obsidian transition-colors duration-500">
            <button 
                onClick=${onBack}
                className="absolute top-32 left-6 md:left-12 flex items-center gap-3 text-charcoal/60 dark:text-white/60 hover:text-gold-500 dark:hover:text-gold-500 transition-colors group z-50"
            >
                <span className="transform group-hover:-translate-x-2 transition-transform duration-300">←</span>
                <span className="uppercase tracking-widest text-sm">Back</span>
            </button>

            <div className="relative w-full max-w-lg bg-cream/10 dark:bg-charcoal/10 backdrop-blur-3xl rounded-[3rem] border border-white/20 shadow-2xl p-12 md:p-16 overflow-hidden animate-[fadeIn_0.8s_ease-out]">
                <!-- Decorative Glows -->
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-gold-300/10 rounded-full blur-[100px]"></div>

                <div className="relative z-10 flex flex-col items-center gap-10">
                    <div className="text-center">
                        <img src="./assets/opulence_logo_transparent.png" alt="Opulence" className="h-16 w-auto mx-auto mb-6" />
                        <h1 className="font-serif text-5xl text-charcoal dark:text-white mb-3 tracking-widest uppercase">Login</h1>
                        <p className="text-gold-500 uppercase tracking-[0.3em] text-[10px]">Access your curated collection</p>
                    </div>

                    <form className="w-full space-y-6" onSubmit=${(e) => e.preventDefault()}>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">Email Address</label>
                            <input 
                                type="email" 
                                className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none transition-colors duration-500"
                                placeholder="name@example.com"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">Password</label>
                            <input 
                                type="password" 
                                className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none transition-colors duration-500"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="pt-4">
                            <button className="w-full py-4 bg-gold-500 text-cream dark:text-obsidian font-bold tracking-widest hover:bg-gold-300 transition-all duration-300 hover:scale-[1.02] rounded-full shadow-xl">
                                ENTER MAISON
                            </button>
                        </div>
                    </form>

                    <div className="text-center space-y-2">
                        <p className="text-charcoal/40 dark:text-white/40 text-[11px] tracking-wide">
                            Newly arrived? <button onClick=${onNavigateToSignUp} className="text-gold-500 hover:text-gold-300 transition-colors uppercase font-medium ml-1">Create Account</button>
                        </p>
                        <p className="text-[10px] text-charcoal/20 dark:text-white/20 italic">Forgot your credentials?</p>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function SignUpPage({ onBack, onNavigateToLogin }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return html`
        <section className="relative min-h-screen flex items-center justify-center p-6 bg-cream dark:bg-obsidian transition-colors duration-500">
            <button 
                onClick=${onBack}
                className="absolute top-32 left-6 md:left-12 flex items-center gap-3 text-charcoal/60 dark:text-white/60 hover:text-gold-500 dark:hover:text-gold-500 transition-colors group z-50"
            >
                <span className="transform group-hover:-translate-x-2 transition-transform duration-300">←</span>
                <span className="uppercase tracking-widest text-sm">Back</span>
            </button>

            <div className="relative w-full max-w-lg bg-cream/10 dark:bg-charcoal/10 backdrop-blur-3xl rounded-[3rem] border border-white/20 shadow-2xl p-12 md:p-16 overflow-hidden animate-[fadeIn_0.8s_ease-out]">
                <!-- Decorative Glows -->
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-gold-300/10 rounded-full blur-[100px]"></div>

                <div className="relative z-10 flex flex-col items-center gap-10">
                    <div className="text-center">
                        <img src="./assets/opulence_logo_transparent.png" alt="Opulence" className="h-16 w-auto mx-auto mb-6" />
                        <h1 className="font-serif text-5xl text-charcoal dark:text-white mb-3 tracking-widest uppercase">Join</h1>
                        <p className="text-gold-500 uppercase tracking-[0.3em] text-[10px]">Begin your olfactory journey</p>
                    </div>

                    <form className="w-full space-y-6" onSubmit=${(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">First Name</label>
                                <input type="text" className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">Last Name</label>
                                <input type="text" className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">Email Address</label>
                            <input type="email" className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gold-500/80 ml-1">Choose Password</label>
                            <input type="password" className="w-full bg-white/5 border-b border-white/20 focus:border-gold-500 py-3 px-1 text-charcoal dark:text-white outline-none" />
                        </div>
                        <div className="pt-4">
                            <button className="w-full py-4 bg-gold-500 text-cream dark:text-obsidian font-bold tracking-widest hover:bg-gold-300 transition-all duration-300 hover:scale-[1.02] rounded-full shadow-xl">
                                CREATE ACCOUNT
                            </button>
                        </div>
                    </form>

                    <div className="text-center">
                        <p className="text-charcoal/40 dark:text-white/40 text-[11px] tracking-wide">
                            Already a member? <button onClick=${onNavigateToLogin} className="text-gold-500 hover:text-gold-300 transition-colors uppercase font-medium ml-1">Sign In</button>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function Navbar({ isDark, toggleTheme, cartOpen, setCartOpen, onNavigateHome, onNavigateToCollection, onAccountOpen }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Collections', href: '#collection', onClick: onNavigateToCollection },
        { name: 'Maison', href: '#' },
        { name: 'Gifts', href: '#' },
    ];

    return html`
        <nav className=${`fixed top-0 w-full z-50 transition-all duration-500 border-b border-white/0 ${scrolled ? 'bg-cream/80 dark:bg-obsidian/80 backdrop-blur-md border-black/5 dark:border-white/5 py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <button className="md:hidden text-charcoal dark:text-silver hover:text-gold-500 dark:hover:text-gold-500 transition-colors" onClick=${() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <${Icons.Menu} />
                </button>
                <a href="#" onClick=${(e) => { e.preventDefault(); onNavigateHome(); }} className="flex items-center gap-3 z-50 group cursor-pointer">
                    <img src="./assets/opulence_logo_transparent.png" alt="Opulence Logo" className="h-10 w-auto object-contain" />
                    <span className="font-serif text-2xl md:text-3xl tracking-widest text-charcoal dark:text-silver group-hover:text-gold-500 dark:group-hover:text-gold-500 transition-colors uppercase">Opulence</span>
                </a>
                <div className="hidden md:flex gap-12 items-center">
                    ${navLinks.map(link => html`<a key=${link.name} href=${link.href} onClick=${(e) => { if (link.onClick) { e.preventDefault(); link.onClick(); } }} className="text-sm uppercase tracking-widest text-charcoal/70 dark:text-silver/70 hover:text-gold-500 dark:hover:text-gold-500 transition-colors">${link.name}</a>`)}
                </div>
                <div className="flex gap-6 items-center">
                    <button onClick=${toggleTheme} className="text-charcoal/70 dark:text-silver/70 hover:text-gold-500 dark:hover:text-gold-500 transition-colors" aria-label="Toggle Theme">
                        ${isDark ? html`<${Icons.Sun} />` : html`<${Icons.Moon} />`}
                    </button>
                    <button onClick=${() => setCartOpen(!cartOpen)} className="text-charcoal/70 dark:text-silver/70 hover:text-gold-500 dark:hover:text-gold-500 transition-colors relative" aria-label="Open Cart">
                        <${Icons.ShoppingBag} />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold-500 rounded-full"></span>
                    </button>
                    <button 
                        onClick=${onAccountOpen}
                        className="text-charcoal/70 dark:text-silver/70 hover:text-gold-500 dark:hover:text-gold-500 transition-colors" 
                        aria-label="Account Options"
                    >
                        <${Icons.User} />
                    </button>
                </div>
            </div>
            <div className=${`fixed inset-0 bg-cream dark:bg-obsidian z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                 <button className="absolute top-6 left-6 text-charcoal dark:text-silver hover:text-gold-500 dark:hover:text-gold-500 transition-colors" onClick=${() => setMobileMenuOpen(false)}><${Icons.X} /></button>
                ${navLinks.map(link => html`<a key=${link.name} href=${link.href} className="font-serif text-3xl text-charcoal dark:text-silver hover:text-gold-500 dark:hover:text-gold-500" onClick=${(e) => { if (link.onClick) { e.preventDefault(); link.onClick(); } setMobileMenuOpen(false); }}>${link.name}</a>`)}
            </div>
        </nav>
    `;
}

function Hero() {
    return html`
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-cream dark:bg-obsidian transition-colors duration-500">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,1)_0%,_rgba(245,245,240,1)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,_rgba(10,10,10,1)_0%,_rgba(5,5,5,1)_100%)] -z-20 transition-colors duration-500"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-300/10 dark:bg-gold-500/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
            <div className="max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6 z-10 text-center md:text-left">
                    <h2 className="text-gold-700 dark:text-gold-500 tracking-[0.3em] text-sm uppercase animate-[fadeIn_1s_ease-out]">The Essence of Future</h2>
                    <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-charcoal dark:text-white leading-tight transition-colors duration-500">
                        <span className="block opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">ETERNAL</span>
                        <span className="block italic text-gold-500/80 dark:text-gold-300 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">VOID</span>
                    </h1>
                    <p className="text-charcoal/60 dark:text-white/60 max-w-md mx-auto md:mx-0 text-lg opacity-0 animate-[fadeIn_1s_ease-out_0.8s_forwards] transition-colors duration-500">Transcend the ordinary with fragrances crafted from the rarest star-flowers and obsidian musk.</p>
                    <div className="pt-8 opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards] flex justify-center md:justify-start gap-6">
                        <button className="px-8 py-4 bg-gold-500 text-cream dark:text-obsidian font-bold tracking-widest hover:bg-gold-300 transition-all duration-300 hover:scale-105 shadow-lg rounded-full">DISCOVER</button>
                        <button className="px-8 py-4 border border-charcoal/20 dark:border-white/20 text-charcoal dark:text-white hover:border-gold-500 hover:text-gold-500 transition-all duration-300 rounded-full">WATCH FILM</button>
                    </div>
                </div>
                <div className="relative h-[50vh] md:h-[80vh] flex items-center justify-center">
                    <img src="./assets/Golden Elixir.png" alt="Opulence Void Perfume" className="max-h-full aspect-square object-cover rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:shadow-[0_20px_100px_20px_rgba(212,175,55,0.2)] animate-[float_6s_ease-in-out_infinite]" />
                    <div className="absolute border border-black/5 dark:border-white/10 rounded-full w-[300px] h-[300px] md:w-[500px] md:h-[500px] animate-[spin_20s_linear_infinite]"></div>
                    <div className="absolute border border-black/5 dark:border-white/5 rounded-full w-[400px] h-[400px] md:w-[600px] md:h-[600px] animate-[spin_30s_linear_infinite_reverse]"></div>
                </div>
            </div>
        </section>
    `;
}

const products = [
    {
        id: 1,
        name: "Essence of Void",
        price: "$250",
        description: "A profound plunge into the absolute. Essence of Void is a masterclass in minimalism, blending cold volcanic ash with deep, resonant notes of black patchouli. It is the scent of a silent universe—expansive, mysterious, and undeniably powerful.",
        image: "./assets/Essence of Void.png"
    },
    {
        id: 2,
        name: "Nebula Whisper",
        price: "$280",
        description: "A swirling mist of celestial beauty. Nebula Whisper combines the ethereal sweetness of cosmic jasmine with the shimmering, citrusy brightness of white stars. It lingers like a forgotten dream, soft yet persistent in the cool vacuum of space.",
        image: "./assets/Nebula Whisper.png"
    },
    {
        id: 3,
        name: "Starlight Musk",
        price: "$320",
        description: "Capturing the radiant warmth of a distant sun. This musk is infused with the glow of golden amber and the delicate touch of solar-warmed bergamot. It is a luminous fragrance that illuminates the senses and leaves an iridescent trail.",
        image: "./assets/Starlight Musk.png"
    },
    {
        id: 4,
        name: "Eclipse Noir",
        price: "$350",
        description: "The perfect balance between light and total shadow. Eclipse Noir opens with sharp, spicy hints of scorched Earth, quickly descending into a rich, velvety heart of dark cacao and midnight sandalwood. It is the scent of a sun obscured.",
        image: "./assets/Eclipse Noir.png"
    },
    {
        id: 5,
        name: "Quantum Rose",
        price: "$290",
        description: "A floral scent that exists in two states at once. Quantum Rose is both fresh and ancient, featuring a chemically-extracted rose absolute that seems to shift in intensity as you move. It is a paradox of botanical grace and futuristic science.",
        image: "./assets/Quantum Rose.png"
    },
    {
        id: 6,
        name: "Celestial Oud",
        price: "$400",
        description: "Ancient wood resin aged in zero gravity. This Oud is lighter than its terrestrial counterparts, yet possesses a complex, metallic depth. Infused with saffron and crushed meteor dust, it represents the absolute pinnacle of interplanetary luxury.",
        image: "./assets/Celestial Oud.png"
    },
    {
        id: 7,
        name: "Lunar Drift",
        price: "$210",
        description: "The cool, metallic freshness of the moon's surface. Lunar Drift is a clean, architectural scent with sharp ozonic notes and a foundation of silver birch. It evokes the feeling of floating through a silent, silver-lit crater at midnight.",
        image: "./assets/Lunar Drift.png"
    },
    {
        id: 8,
        name: "Astral Bloom",
        price: "$270",
        description: "A fragrance derived from flowers that only bloom in the light of a supernova. Astral Bloom is an explosion of floral intensity, tempered by a soft, radiation-proof musk. It is chaotic, beautiful, and fleetingly rare.",
        image: "./assets/Astral Bloom.png"
    },
    {
        id: 9,
        name: "Galactic Amber",
        price: "$310",
        description: "Golden warmth trapped in the amber of time. This scent is a rich, honeyed archive of the galaxy's history. Notes of caramelized resin and charred cedar create a timeless embrace that feels both primordial and light-years ahead.",
        image: "./assets/Galactic Amber.png"
    },
    {
        id: 10,
        name: "Ethereal Mist",
        price: "$260",
        description: "A vaporous, ghostly fragrance that lingers like a spectre. Ethereal Mist is composed of semi-translucent notes of white lily and damp stellar fog. It is a quiet, haunting scent that feels like a presence just out of sight.",
        image: "./assets/Ethereal Mist.png"
    },
    {
        id: 11,
        name: "Solar Flare",
        price: "$295",
        description: "A burst of intense citrus in a heliocentric orbit. Solar Flare is a sharp, energetic composition of blood orange, ginger, and scorched vetiver. It radiates a fierce, life-giving heat that cuts through the cryogenic cold of space.",
        image: "./assets/Solar Flare.png"
    },
    {
        id: 12,
        name: "Cosmic Dust",
        price: "$240",
        description: "Powdery iris floating in the vast vacuum. Cosmic Dust is a delicate, earthy scent that captures the texture of the universe. Subtle notes of violet leaf and crushed silica create a fragrance that is both grounded and boundless.",
        image: "./assets/Cosmic Dust.png"
    },
    {
        id: 13,
        name: "Infinity Edge",
        price: "$330",
        description: "Limitless oceanic notes on a curve of time. Infinity Edge is a deep, saline fragrance that evokes the pressure and majesty of a black hole's event horizon. It is the scent of the beginning and the end of all things.",
        image: "./assets/Infinity Edge.png"
    },
    {
        id: 14,
        name: "Dark Matter",
        price: "$360",
        description: "A heavy, invisible musk that pulls everything closer. Dark Matter is a dense, gravitational fragrance built on a base of tobacco leaf and rare, dark resins. It is a scent that doesn't just linger; it tethers you to the Earth.",
        image: "./assets/Dark Matter.png"
    },
    {
        id: 15,
        name: "Zenith Prime",
        price: "$275",
        description: "The highest peak of floral intensity. Zenith Prime is an uncompromising blend of royal lily and compressed gardenia. It represents the absolute summit of botanical expression, distilled into a single, flawless drop of Opulence.",
        image: "./assets/Zenith Prime.png"
    },
    {
        id: 16,
        name: "Event Horizon",
        price: "$310",
        description: "A scent you can never escape. Event Horizon is a magnetic combination of smoked vanilla and dark, crushed leather. Once the notes take hold, they draw you into a cycle of addiction that transcends the physical realm.",
        image: "./assets/Event Horizon.png"
    },
    {
        id: 17,
        name: "Supernova Burst",
        price: "$285",
        description: "Explosive spices that birth new stars. This fragrance is a high-energy collision of cardamom, black pepper, and radiant saffron. It is a vibrant, life-affirming scent that marks the violent beauty of celestial rebirth.",
        image: "./assets/Supernova burst.png"
    },
    {
        id: 18,
        name: "Interstellar Drift",
        price: "$255",
        description: "Woody notes wandering between distant galaxies. Interstellar Drift is a nomadic scent, featuring cold cedarwood and the dry chill of deep space. It is for those who find comfort in the journey rather than the destination.",
        image: "./assets/Interstellar Drift.png"
    },
    {
        id: 19,
        name: "Polaris Guide",
        price: "$225",
        description: "A steady, navigating light of pure vanilla and white wood. Polaris Guide is a calming, orienting fragrance that provides a sense of peace in the vast unknown. It is the north star of the collection—reliable, elegant, and bright.",
        image: "./assets/Polaris Guide.png"
    },
    {
        id: 20,
        name: "Aurora Velour",
        price: "$300",
        description: "Soft, velvet waves of the northern lights. Aurora Velour is a shimmering dance of lavender and iridescent musk. It drapes over the skin like a ribbon of light, colorful and constant in the dark winter sky.",
        image: "./assets/Aurora Velour.png"
    }
];

function ProductDetails({ product, onBack, onAddToCart }) {
    if (!product) return null;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return html`
        <section className="pt-32 pb-20 min-h-screen bg-cream dark:bg-obsidian animate-[fadeIn_0.5s_ease-out]">
            <div className="max-w-7xl mx-auto px-6">
                <!-- Back Button -->
                <button 
                    onClick=${onBack}
                    className="mb-12 flex items-center gap-3 text-charcoal/60 dark:text-white/60 hover:text-gold-500 dark:hover:text-gold-500 transition-colors group"
                >
                    <span className="transform group-hover:-translate-x-2 transition-transform duration-300">←</span>
                    <span className="uppercase tracking-widest text-sm">Back to Collection</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <!-- Image Side -->
                    <div className="relative aspect-[4/5] bg-charcoal/5 dark:bg-white/5 overflow-hidden animate-[slideUp_0.8s_ease-out] group rounded-sm shadow-xl">
                        <!-- Glass backdrop effect (Behind Image) -->
                        <div className="absolute inset-0 bg-white/20 dark:bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 z-0"></div>

                        ${product.image
            ? html`<img src=${product.image} alt=${product.name} className="relative z-10 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />`
            : html`
                                <div className="absolute inset-0 flex items-center justify-center text-charcoal/20 dark:text-white/20 font-serif italic text-2xl relative z-10">
                                    ${product.name}
                                </div>
                            `
        }
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 z-20 pointer-events-none"></div>
                    </div>

                    <!-- Content Side -->
                    <div className="flex flex-col gap-8">
                        <div className="animate-[slideUp_0.8s_ease-out_0.2s_both]">
                            <h1 className="font-serif text-5xl md:text-7xl text-charcoal dark:text-white mb-6 leading-none tracking-tight">${product.name}</h1>
                            <p className="text-3xl text-gold-500 font-serif italic">${product.price}</p>
                        </div>
                        
                        <div className="space-y-6 text-charcoal/70 dark:text-white/70 text-lg font-light leading-relaxed animate-[slideUp_0.8s_ease-out_0.4s_both]">
                            <p>${product.description}</p>
                        </div>

                        <div className="pt-8 border-t border-black/10 dark:border-white/10 animate-[slideUp_0.8s_ease-out_0.6s_both]">
                            <button 
                                onClick=${() => onAddToCart(product)}
                                className="w-full md:w-auto px-8 py-3 bg-gold-500 text-cream dark:text-obsidian font-medium tracking-[0.2em] hover:bg-gold-300 transition-all duration-300 hover:scale-105 rounded-full"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function FeaturedCollection({ onProductClick }) {
    return html`
        <section className="py-24 bg-cream dark:bg-obsidian relative z-10 transition-colors duration-500" id="collection">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-gold-500 uppercase tracking-widest text-sm mb-4">The Collection</h2>
                    <h3 className="font-serif text-4xl md:text-5xl text-charcoal dark:text-white transition-colors duration-500">Curated Essences</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    ${products.map(product => html`
                        <div key=${product.id} className="group cursor-pointer" onClick=${() => onProductClick(product)}>
                            <div className="relative w-full aspect-[4/5] mb-6 overflow-visible">
                                <!-- Glass backdrop effect -->
                                <div className="absolute inset-0 bg-white/10 dark:bg-black/10 backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10 scale-110"></div>
                                
                                <!-- Image container -->
                                <div className="relative w-full h-full bg-charcoal/5 dark:bg-white/5 overflow-hidden transition-colors duration-500">
                                    ${product.image
            ? html`<img src=${product.image} alt=${product.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />`
            : html`
                                            <div className="absolute inset-0 flex items-center justify-center text-charcoal/20 dark:text-white/20 font-serif italic text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                Image Placeholder
                                            </div>
                                        `
        }
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 dark:group-hover:bg-white/5 transition-colors duration-500"></div>
                                </div>
                            </div>
                            <div className="text-center">
                                <h4 className="font-serif text-2xl text-charcoal dark:text-white mb-2 group-hover:text-gold-500 transition-colors duration-300">${product.name}</h4>
                                <p className="text-gold-500 mb-3 text-sm tracking-wide font-medium">${product.price}</p>
                            </div>
                        </div>
                    `)}
                </div>
            </div>
        </section>
    `;
}


function AboutSection() {
    return html`
        <section className="py-24 bg-white dark:bg-charcoal relative overflow-hidden transition-colors duration-500">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-square bg-cream dark:bg-obsidian border border-black/5 dark:border-white/5 p-2 rotate-3 transition-colors duration-500">
                     <img src="./assets/about-image.png" alt="Craftsmanship" className="w-full h-full object-cover opacity-80 dark:opacity-60 grayscale hover:grayscale-0 transition-all duration-700" />
                     <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold-500 z-10"></div>
                </div>
                <div className="relative z-10">
                    <h2 className="font-serif text-5xl md:text-6xl text-charcoal dark:text-white mb-8 leading-tight transition-colors duration-500">Crafting the <br /><span className="text-gold-500 italic">Unimaginable</span></h2>
                    <p className="text-charcoal/70 dark:text-white/60 leading-relaxed mb-8 text-lg font-light transition-colors duration-500">Opulence is not merely a fragrance; it is an architectural marvel of scent. Born from the fusion of ancient alchemy and futuristic molecular extraction, each bottle contains a universe of emotion.</p>
                    <p className="text-charcoal/70 dark:text-white/60 leading-relaxed mb-8 text-lg font-light transition-colors duration-500">We source ingredients from the edges of the world—and beyond. Designed for the visionary who shapes tomorrow.</p>
                    <a href="#" className="inline-block text-gold-700 dark:text-gold-500 uppercase tracking-widest text-sm border-b border-gold-500/30 pb-2 hover:border-gold-500 transition-colors">Read Our Story</a>
                </div>
            </div>
        </section>
    `;
}

function Cart({ isOpen, setIsOpen, cartItems, onUpdateQuantity, onRemoveItem }) {
    const total = cartItems.reduce((sum, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return sum + (price * item.quantity);
    }, 0);

    return html`
        <div className=${`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
            <!-- Backdrop -->
            <div 
                onClick=${() => setIsOpen(false)} 
                className=${`absolute inset-0 bg-black transition-opacity duration-300 ${isOpen ? 'opacity-50' : 'opacity-0'}`}
            ></div>
            
            <!-- Cart Panel -->
            <div className=${`absolute top-0 right-0 h-full w-full md:w-[450px] bg-cream/60 dark:bg-charcoal/60 backdrop-blur-2xl shadow-2xl border-l border-black/20 dark:border-white/20 transform transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <!-- Header -->
                    <div className="flex justify-between items-center p-6 border-b border-black/10 dark:border-white/10">
                        <h2 className="font-serif text-2xl text-charcoal dark:text-white">Your Cart</h2>
                        <button 
                            onClick=${() => setIsOpen(false)} 
                            className="text-charcoal/70 dark:text-silver/70 hover:text-gold-500 dark:hover:text-gold-500 transition-colors"
                            aria-label="Close Cart"
                        >
                            <${Icons.X} />
                        </button>
                    </div>
                    
                    <!-- Cart Items -->
                    <div className="flex-1 p-6 overflow-y-auto">
                        ${cartItems.length === 0
            ? html`
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <div className="mb-4 text-charcoal/20 dark:text-white/20">
                                        <${Icons.ShoppingBag} />
                                    </div>
                                    <p className="text-charcoal/60 dark:text-white/60 mb-2">Your cart is empty</p>
                                    <p className="text-charcoal/40 dark:text-white/40 text-sm">Add some fragrances to get started</p>
                                </div>
                            `
            : html`
                                <div className="space-y-4">
                                    ${cartItems.map(item => html`
                                        <div key=${item.id} className="flex gap-4 p-4 bg-white/40 dark:bg-black/20 rounded-lg">
                                            <div className="w-20 h-20 bg-charcoal/5 dark:bg-white/5 rounded overflow-hidden flex-shrink-0">
                                                ${item.image
                    ? html`<img src=${item.image} alt=${item.name} className="w-full h-full object-cover" />`
                    : html`<div className="w-full h-full flex items-center justify-center text-charcoal/20 dark:text-white/20 text-xs">No Image</div>`
                }
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-serif text-charcoal dark:text-white text-sm mb-1 truncate">${item.name}</h3>
                                                <p className="text-gold-500 text-sm mb-2">${item.price}</p>
                                                <div className="flex items-center gap-3">
                                                    <button 
                                                        onClick=${() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                                        className="w-6 h-6 rounded-full border border-charcoal/20 dark:border-white/20 flex items-center justify-center text-charcoal dark:text-white hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-colors text-sm"
                                                    >−</button>
                                                    <span className="text-charcoal dark:text-white text-sm font-medium w-6 text-center">${item.quantity}</span>
                                                    <button 
                                                        onClick=${() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                        className="w-6 h-6 rounded-full border border-charcoal/20 dark:border-white/20 flex items-center justify-center text-charcoal dark:text-white hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-colors text-sm"
                                                    >+</button>
                                                </div>
                                            </div>
                                            <button 
                                                onClick=${() => onRemoveItem(item.id)}
                                                className="text-charcoal/40 dark:text-white/40 hover:text-red-500 transition-colors self-start"
                                            >
                                                <${Icons.X} />
                                            </button>
                                        </div>
                                    `)}
                                </div>
                            `
        }
                    </div>
                    
                    <!-- Footer -->
                    <div className="border-t border-black/10 dark:border-white/10 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-charcoal dark:text-white font-medium">Total</span>
                            <span className="text-2xl font-serif text-gold-500">$${total.toFixed(2)}</span>
                        </div>
                        <button 
                            className="w-full py-3 bg-gold-500 text-cream dark:text-obsidian font-medium tracking-widest hover:bg-gold-300 transition-all duration-300 rounded-full"
                            disabled=${cartItems.length === 0}
                        >
                            CHECKOUT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function Footer() {
    return html`
        <footer className="bg-obsidian py-20 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <a href="#" className="flex items-center gap-3 mb-6 group">
                            <img src="./assets/opulence_logo_transparent.png" alt="Opulence Logo" className="h-8 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                            <span className="font-serif text-2xl text-white group-hover:text-gold-500 transition-colors">OPULENCE</span>
                        </a>
                        <p className="text-white/40 text-sm">The future of fragrance. <br /> Paris — Tokyo — Mars</p>
                    </div>
                    <div>
                        <h4 className="text-white font-serif mb-6">Shop</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Best Sellers</a></li>
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">New Arrivals</a></li>
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Gift Sets</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-serif mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Contact Us</a></li>
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Shipping</a></li>
                            <li><a href="#" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Returns</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-serif mb-6">Newsletter</h4>
                        <form className="flex gap-2 border-b border-white/20 pb-2">
                             <input type="email" placeholder="Email Address" className="bg-transparent text-white w-full focus:outline-none placeholder-white/30" />
                             <button className="text-gold-500 uppercase text-xs tracking-widest hover:text-white transition-colors px-4 rounded-full">Join</button>
                        </form>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
                    <p className="text-white/20 text-xs">© 2025 Opulence Fragrances. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                         <a href="https://github.com/AnweshPurohit" target="_blank" rel="noopener noreferrer" className="text-white/20 text-xs cursor-pointer hover:text-white transition-colors">GitHub</a>
                         <span className="text-white/20 text-xs cursor-pointer hover:text-white">Instagram</span>
                         <span className="text-white/20 text-xs cursor-pointer hover:text-white">Twitter</span>
                    </div>
                </div>
            </div>
        </footer>
    `;
}

function LiquidBackground({ isDark }) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDark) {
                setMousePos({
                    x: (e.clientX - window.innerWidth / 2) / 20,
                    y: (e.clientY - window.innerHeight / 2) / 20
                });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isDark]);

    return html`
        <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none transition-colors duration-1000 ${isDark ? 'bg-black opacity-100' : 'opacity-40'}">
            <div className=${`absolute inset-0 gooey-filter filter blur-[40px] transition-opacity duration-1000 ${isDark ? 'opacity-0' : 'opacity-100'}`}>
                <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-charcoal rounded-full mix-blend-multiply animate-liquid animate-morph opacity-80"></div>
                <div className="absolute top-[30%] right-[10%] w-[600px] h-[600px] bg-obsidian rounded-full mix-blend-multiply animate-liquid animate-morph opacity-70 [animation-duration:35s] [animation-delay:-5s]"></div>
                <div className="absolute bottom-[10%] left-[15%] w-[450px] h-[450px] bg-charcoal rounded-full mix-blend-multiply animate-liquid animate-morph opacity-60 [animation-duration:30s] [animation-delay:-10s]"></div>
                <div className="absolute top-[50%] left-[40%] w-[550px] h-[550px] bg-obsidian rounded-full mix-blend-multiply animate-liquid animate-morph opacity-50 [animation-duration:40s] [animation-delay:-15s]"></div>
            </div>
             <div className=${`absolute inset-0 transition-opacity duration-1000 ${isDark ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gold-500 rounded-full blur-[100px] opacity-20 mix-blend-screen transition-transform duration-300 ease-out" style=${{ transform: `translate(${mousePos.x * -1.5 - 50}%, ${mousePos.y * -1.5 - 50}%)` }}></div>
                <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gold-300 rounded-full blur-[80px] opacity-30 mix-blend-screen transition-transform duration-300 ease-out" style=${{ transform: `translate(${mousePos.x + 30}%, ${mousePos.y + 30}%)` }}></div>
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-gold-700 rounded-full blur-[60px] opacity-20 mix-blend-screen transition-transform duration-300 ease-out" style=${{ transform: `translate(${mousePos.x * 2 - 50}%, ${mousePos.y * 2 - 50}%)` }}></div>
            </div>
        </div>
    `;
}

function App() {
    const [isDark, setIsDark] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [currentView, setCurrentView] = useState('home'); // 'home', 'login', 'signup'
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        if (localStorage.theme === 'dark') {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
            if (!localStorage.theme) localStorage.theme = 'light';
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setIsDark(true);
        }
    };

    const handleAddToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
        setCartOpen(true);
    };

    const handleUpdateQuantity = (productId, newQuantity) => {
        if (newQuantity === 0) {
            setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === productId
                        ? { ...item, quantity: newQuantity }
                        : item
                )
            );
        }
    };

    const handleRemoveItem = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    const handleNavigateHome = () => {
        setSelectedProduct(null);
        setCurrentView('home');
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    const handleNavigateToCollection = () => {
        setSelectedProduct(null);
        setCurrentView('home');
        setTimeout(() => {
            const collectionSection = document.getElementById('collection');
            if (collectionSection) {
                collectionSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const renderMainContent = () => {
        if (currentView === 'login') {
            return html`<${LoginPage} onBack=${() => setCurrentView('home')} onNavigateToSignUp=${() => setCurrentView('signup')} />`;
        }
        if (currentView === 'signup') {
            return html`<${SignUpPage} onBack=${() => setCurrentView('home')} onNavigateToLogin=${() => setCurrentView('login')} />`;
        }

        if (selectedProduct) {
            return html`<${ProductDetails} 
                product=${selectedProduct} 
                onBack=${() => {
                    setSelectedProduct(null);
                    setTimeout(() => {
                        const collectionSection = document.getElementById('collection');
                        if (collectionSection) {
                            collectionSection.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 100);
                }} 
                onAddToCart=${handleAddToCart} 
            />`;
        }

        return html`
            <${Hero} />
            <${FeaturedCollection} onProductClick=${setSelectedProduct} />
            <${AboutSection} />
        `;
    };

    return html`
        <div className="antialiased selection:bg-gold-500 selection:text-black min-h-screen relative">
            <${LiquidBackground} isDark=${isDark} />
            <${Navbar} 
                isDark=${isDark} 
                toggleTheme=${toggleTheme} 
                cartOpen=${cartOpen} 
                setCartOpen=${setCartOpen} 
                onNavigateHome=${handleNavigateHome} 
                onNavigateToCollection=${handleNavigateToCollection}
                onAccountOpen=${() => setAuthModalOpen(true)}
            />
            <${Cart} isOpen=${cartOpen} setIsOpen=${setCartOpen} cartItems=${cartItems} onUpdateQuantity=${handleUpdateQuantity} onRemoveItem=${handleRemoveItem} />
            <${AuthModal} 
                isOpen=${authModalOpen} 
                onClose=${() => setAuthModalOpen(false)} 
                onLogin=${() => { setAuthModalOpen(false); setCurrentView('login'); }}
                onSignUp=${() => { setAuthModalOpen(false); setCurrentView('signup'); }}
            />
            <main className="relative">
                ${renderMainContent()}
            </main>
            <${Footer} />
        </div>
    `;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(html`<${App} />`);
