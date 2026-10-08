import { SidebarTrigger } from '../ui/sidebar';
import OperationalAlertsPopover from './OperationalAlerts/OperationalAlertsPopover';

const Topbar = () => (
    <div className="flex items-center justify-between w-full z-50 px-2">
        <div className="flex items-center gap-4">
            <SidebarTrigger />
        </div>

        <OperationalAlertsPopover />
    </div>
);

export default Topbar;
