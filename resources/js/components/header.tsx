import { useScroll } from '@/hooks/use-scroll'; 
import Navigation from './navigation';
import MobileMenu from './mobile-menu';

const desktopQuery = window.matchMedia('(min-width: 64rem)');

const heroThreshold = (): number =>
    window.innerHeight * (desktopQuery.matches ? 0.4 : 0.25);

export default function Header() {
    const isPastHero = useScroll(heroThreshold);
    return (
        <header className="flex justify-end fixed top-0 w-full z-10 p-1 md:p-0">
            <div
                aria-hidden
                className={`absolute inset-x-0 top-0 h-24 -z-10 bg-linear-to-b from-brand-black/80 to-transparent transition-opacity duration-300 ${
                    isPastHero ? 'opacity-100' : 'opacity-0'
                }`}
            />
            <nav className="px-10 py-4 hidden md:flex">
                <Navigation className={`flex gap-6 text-header-4 transition-colors duration-300  ${
                        isPastHero ? 'text-white' : 'text-black'
                    }`}/>
            </nav>
            <button popoverTarget="mobile-menu" popoverTargetAction="show" aria-label="Open menu" className={`md:hidden transition-colors duration-300  ${
                        isPastHero ? 'text-white' : 'text-black'
                    }`}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 20H35M5 10H35M5 30H35" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
                </svg>
            </button>
            <MobileMenu />
        </header>
    )
}