import Navigation from "./navigation";

import crossIcon from "../../img/cross.svg";

export default function MobileMenu() {
    return (
        <div className="align-bottom md:hidden bg-brand-black w-full p-1" id="mobile-menu" popover="">
            <button className="block ml-auto" popoverTarget="mobile-menu" popoverTargetAction="hide" aria-label="Close menu">
                <img src={crossIcon} alt="cross Icon" />
            </button>
            <Navigation className="flex flex-col items-center gap-6 pt-1 pb-3 text-header-4 transition-colors duration-300 text-white" />
        </div>
    )
}