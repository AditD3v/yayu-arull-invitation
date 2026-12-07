import {
    MailOpen,
    Heart,
    CalendarDays,
    MapPin,
    Images,
    Gift,
    MessageCircle,
} from "lucide-react";

import type {
    NavigationItem,
} from "../config";

const navigationIcons = {
    home: MailOpen,
    couple: Heart,
    event: CalendarDays,
    location: MapPin,
    gallery: Images,
    gift: Gift,
    rsvp: MessageCircle,
};

type BottomNavigationProps = {
    items: NavigationItem[];
    active: string;
    onNavigate: (id: string) => void;
};

export default function BottomNavigation({
    items,
    active,
    onNavigate,
}: BottomNavigationProps) {
    return (
        <nav
            className="bottom-nav"
            aria-label="Navigasi undangan"
        >
            {items.map((item) => {
                const Icon = navigationIcons[item.icon];

                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        aria-current={
                            active === item.id
                                ? "location"
                                : undefined
                        }
                    >
                        <span className="nav-icon">
                            <Icon
                                size={18}
                                strokeWidth={1.3}
                            />
                        </span>

                        <span className="nav-label">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}