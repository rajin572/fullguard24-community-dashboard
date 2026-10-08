import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { getImageUrl } from "@/helpers/config/envConfig";
import { cn } from "@/lib/utils";

interface CandidateAvatarProps {
  name: string;
  photo: string | null;
  className?: string;
}

const CandidateAvatar: React.FC<CandidateAvatarProps> = ({ name, photo, className }) => (
  <Avatar className={cn("size-9", className)}>
    {photo && <AvatarImage src={`${getImageUrl()}${photo}`} alt={name} />}
    <AvatarFallback className="bg-indigo-500/20 text-[11px] font-bold uppercase text-indigo-200">
      {name.trim().slice(0, 2)}
    </AvatarFallback>
  </Avatar>
);

export default CandidateAvatar;
