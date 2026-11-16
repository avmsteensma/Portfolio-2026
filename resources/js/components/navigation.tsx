export default function Navigation ({className}: {className: string}) {
    const links = [
        {label: "Projects", id: "projects"}, 
        {label: "About me", id: "about-me"}, 
    ];
    return (
        <ul className={className}>
            {links.map((link) => (
                <li key={link.id}>
                    <a 
                        href={`#${link.label}`}
                        onClick={(e) => e.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover()}
                    >{link.label}</a>
                </li>
            ))}
        </ul>
    )
}