import EditProfileView from "../components/profile/EditProfileView";
import { useEditProfile } from "../hooks/useEditProfile";

export default function EditProfile() {
  const editProfile = useEditProfile();
  return <EditProfileView {...editProfile} />;
}
