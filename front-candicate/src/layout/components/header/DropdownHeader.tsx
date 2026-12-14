import DropdownItem from "./DropdownItem"
import { NavLinkType } from "./navLinks"

type DropdownHeaderPropsType = {
    links?: NavLinkType[]
}

const DropdownHeader = ({links = []}: DropdownHeaderPropsType) => {

    return (
        <div className="flex flex-col gap-1 min-w-72 max-h-96 overflow-y-auto">
            {links.map((link) => (
                <DropdownItem
                    key={link.id}
                    {...link}
                />
            ))}
        </div>
    )
}

export default DropdownHeader
