import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
const delImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/del-modal-img.png";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
interface IResourceGrpDelModal {
  onHide: () => void;
  departmentId?: string;
}

const ResourceGrpDelModal = ({ onHide, departmentId, }: IResourceGrpDelModal) => {
  const { deleteGroup } = useResourceGroup();
  const onDelete = () => {
    deleteGroup()
    onHide()
  };

  return (
    <div>
      <div className="text-center">
        <div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" className="img-fluid" />
        </div>
        <div className="my-3 mt-4">
          <Heading label="Are you Sure?" variant="heading2" />
          <p className="my-2">You are deleting the Resource Group</p>
        </div>
        <div className="mt-4">
          <Button
            type="button"
            color="primary"
            label="Cancel"
            onClick={onHide}
          />
          <Button
            type="button"
            color="secondary"
            label="Delete"
            onClick={onDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default ResourceGrpDelModal;
