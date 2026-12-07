import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { getImageUrl } from "@/helpers/config/envConfig";
import { cn } from "@/lib/utils";

interface CandidateAvatarProps {
  name: string;
  /** Absolute URL from the API, or a path on the file host. */
  photo: string | null;
  className?: string;
}

const resolvePhoto = (photo: string) => (/^https?:/i.test(photo) ? photo : `${getImageUrl()}${photo}`);

const CandidateAvatar: React.FC<CandidateAvatarProps> = ({ name, photo, className }) => (
  <Avatar className={cn("size-9", className)}>
    {photo && <AvatarImage src={resolvePhoto(photo)} alt={name} className="object-cover" />}
    <AvatarFallback className="bg-indigo-500/20 text-[11px] font-bold uppercase text-indigo-200">
      {name.trim().slice(0, 2)}
    </AvatarFallback>
  </Avatar>
);

export default CandidateAvatar;
