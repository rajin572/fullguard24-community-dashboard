import { SidebarTrigger } from '../ui/sidebar';
import NotificationsPopover from './Notifications/NotificationsPopover';

const Topbar = () => (
    <div className="flex items-center justify-between w-full z-50 px-2">
        <div className="flex items-center gap-4">
            <SidebarTrigger />
        </div>

        <NotificationsPopover />
    </div>
);

export default Topbar;
