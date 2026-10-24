import EditPhotosView from "../components/profile/EditPhotosView";
import { useEditPhotos } from "../hooks/useEditPhotos";

export default function EditPhotos() {
  const editPhotos = useEditPhotos();
  return <EditPhotosView {...editPhotos} />;
}
