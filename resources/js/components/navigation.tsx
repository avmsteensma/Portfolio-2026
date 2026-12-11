export default function Navigation ({className}: {className: string}) {
    const links = [
        {label: "Projects", id: "Projects"}, 
        {label: "About me", id: "About-me"}, 
    ];
    return (
        <ul className={className}>
            {links.map((link) => (
                <li key={link.id}>
                    <a 
                        href={`#${link.id}`}
                        onClick={(e) => e.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover()}
                    >{link.label}</a>
                </li>
            ))}
        </ul>
    )
}