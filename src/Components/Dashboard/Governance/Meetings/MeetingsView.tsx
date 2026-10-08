import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IMeeting } from "@/types";
import GovernanceSectionCard from "../shared/GovernanceSectionCard";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { DUMMY_MEETINGS } from "./meetingDummyData";
import MeetingCard from "./MeetingCard";
import MeetingDetailModal from "./MeetingDetailModal";
import ScheduleMeetingModal from "./ScheduleMeetingModal";
// import { useGetMeetingsQuery } from "@/redux/features/governance/governanceApi";

const MeetingsView: React.FC = () => {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<IMeeting | null>(null);

  // TODO: wire to useGetMeetingsQuery once the endpoint exists.
  // const { data, isFetching } = useGetMeetingsQuery(
  //   { page: 1, limit: 20 },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const meetings = data?.data?.data ?? [];
  const isFetching = false;
  const meetings = DUMMY_MEETINGS;

  return (
    <div className="space-y-5">
      <GovernanceSectionCard
        title="Community Meetings, AGMs & Minutes Documentation"
        description="Official statutory general meetings, town halls, electronic voting on motions, and AI-assisted minutes transcription."
        action={
          <Button
            type="button"
            onClick={() => setIsScheduleOpen(true)}
            className={`h-9 px-4 ${INDIGO_BUTTON_CLASS}`}
          >
            <Plus className="size-4" />
            Schedule Meeting
          </Button>
        }
      />

      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : meetings.length === 0 ? (
        <div className="py-10 text-center text-sm text-secondbase-color">
          No meetings found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard
              key={meeting._id}
              meeting={meeting}
              onViewDetails={setSelectedMeeting}
            />
          ))}
        </div>
      )}

      <ScheduleMeetingModal open={isScheduleOpen} onOpenChange={setIsScheduleOpen} />
      <MeetingDetailModal meeting={selectedMeeting} onClose={() => setSelectedMeeting(null)} />
    </div>
  );
};

export default MeetingsView;
