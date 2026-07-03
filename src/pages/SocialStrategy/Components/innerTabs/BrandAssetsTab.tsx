import { useState, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import {
    AddCard,
    ColorCard,
    ImageCard,
    FontCard,
} from "../Cards/BrandAssetsCards";
import AddColorModal from "../addColorModal";
import AddFileModal from "../AddFileModal";
import CommonModal from "src/components/Modals/CommonModal";
import { FiDownload } from "react-icons/fi";
import { toast } from "react-toastify";
import { useAppSelector } from "src/store";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import BrandAssetsTabSkeletonLoader from "src/components/SkeltonLoaders/SocialStrategyBrandAssestsLoader";
import SkeletonLoading from "src/components/SkeletonLoading";
import AddCategoryModal from "../AddCategoryModal";
import { MdDeleteOutline } from "react-icons/md";
import DeleteModalComponent from "src/components/common/DeleteModal/DeleteModal";
import { IoAdd } from "react-icons/io5";

const BrandAssetsTabComp = () => {
    const [showColorModal, setShowColorModal] = useState(false);
    const [showFileModal, setShowFileModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false); // Add delete modal state
    
    const [currentAsset, setCurrentAsset] = useState(null);
    const [isAddingToCategory, setIsAddingToCategory] = useState(false);
    const [colorToEdit, setColorToEdit] = useState(null);
    const [fileToEdit, setFileToEdit] = useState(null);
    const [viewContent, setViewContent] = useState({ type: "", content: "", name: "" });
    
    // Add delete modal state
    const [deleteModalData, setDeleteModalData] = useState({
        type: "", // 'color', 'file', 'category'
        title: "",
        asset: null,
        index: null
    });
    
    const { getBrandAssets, deleteBrandAssets, updateBrandAssets } = useWorkspace();
    const brand_assets = useAppSelector((state) => state.Workspace.brand_assets);
    const status = useAppSelector((state) => state.Workspace.brandAssetStatus);

    useEffect(() => {
        getBrandAssets();
    }, []);

    // Color Card Actions
    const handleCopyHex = (hex) => {
        navigator.clipboard.writeText(hex);
        toast.success(`Color ${hex} copied to clipboard!`);
    };

    const handleEditColor = (asset, colorValue, colorIndex) => {
        setCurrentAsset(asset);
        setColorToEdit({ color: colorValue, index: colorIndex });
        setIsAddingToCategory(false);
        setShowColorModal(true);
    };

    const handleDeleteColor = (asset, colorIndex) => {
        setDeleteModalData({
            type: "color",
            title: `${asset.category} Color ${colorIndex + 1}`,
            asset: asset,
            index: colorIndex
        });
        setShowDeleteModal(true);
    };

    const confirmDeleteColor = async () => {
        try {
            const { asset, index } = deleteModalData;
            const updatedValues = [...asset.values];
            updatedValues.splice(index, 1);

            if (updatedValues.length === 0) {
                toast.error("Cannot delete the last color. Use delete category instead.");
                setShowDeleteModal(false);
                return;
            }

            const data = {
                businessId: asset.businessId,
                category: asset.category,
                values: updatedValues,
                type: "color",
                isDeleted: false,
                createdBy: asset.createdBy,
                updatedBy: asset.updatedBy,
            };

            await updateBrandAssets(asset._id, data);
            toast.success("Color deleted successfully!");
            getBrandAssets();
            setShowDeleteModal(false);
        } catch (error) {
            toast.error("Failed to delete color");
            setShowDeleteModal(false);
        }
    };

    // File/Image Card Actions
    const handleViewFile = (url, type, name) => {
        setViewContent({ 
            type: type, 
            content: url, 
            name: name 
        });
        setShowViewModal(true);
    };

    const handleDownloadFile = (url, name) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = name || 'download';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success('Download started!');
    };

    const handleEditFile = (asset, fileUrl, fileIndex) => {
        setCurrentAsset(asset);
        setFileToEdit({ url: fileUrl, index: fileIndex });
        setIsAddingToCategory(false);
        setShowFileModal(true);
    };

    const handleDeleteFile = (asset, fileIndex) => {
        setDeleteModalData({
            type: "file",
            title: `${asset.category} File ${fileIndex + 1}`,
            asset: asset,
            index: fileIndex
        });
        setShowDeleteModal(true);
    };

    const confirmDeleteFile = async () => {
        try {
            const { asset, index } = deleteModalData;
            const updatedValues = [...asset.values];
            updatedValues.splice(index, 1);

            if (updatedValues.length === 0) {
                toast.error("Cannot delete the last file. Use delete category instead.");
                setShowDeleteModal(false);
                return;
            }

            const data = {
                businessId: asset.businessId,
                category: asset.category,
                values: updatedValues,
                type: "file",
                isDeleted: false,
                createdBy: asset.createdBy,
                updatedBy: asset.updatedBy,
            };

            await updateBrandAssets(asset._id, data);
            toast.success("File deleted successfully!");
            getBrandAssets();
            setShowDeleteModal(false);
        } catch (error) {
            toast.error("Failed to delete file");
            setShowDeleteModal(false);
        }
    };

    const handleDeleteCategory = (assetId, categoryName) => {
        setDeleteModalData({
            type: "category",
            title: categoryName,
            asset: { _id: assetId, category: categoryName },
            index: null
        });
        setShowDeleteModal(true);
    };

    const confirmDeleteCategory = async () => {
        try {
            const { asset } = deleteModalData;
            await deleteBrandAssets(asset._id);
            toast.success(`${asset.category} category deleted successfully!`);
            getBrandAssets();
            setShowDeleteModal(false);
        } catch (error) {
            toast.error("Failed to delete category");
            setShowDeleteModal(false);
        }
    };

    // Handle delete confirmation based on type
    const handleDeleteConfirm = () => {
        switch (deleteModalData.type) {
            case 'color':
                confirmDeleteColor();
                break;
            case 'file':
                confirmDeleteFile();
                break;
            case 'category':
                confirmDeleteCategory();
                break;
            default:
                setShowDeleteModal(false);
        }
    };

    // Add actions
    const handleAddColorToCategory = (asset) => {
        setCurrentAsset(asset);
        setColorToEdit(null);
        setIsAddingToCategory(true);
        setShowColorModal(true);
    };

    const handleAddFileToCategory = (asset) => {
        setCurrentAsset(asset);
        setFileToEdit(null);
        setIsAddingToCategory(true);
        setShowFileModal(true);
    };

    const handleCreateNewCategory = () => {
        setShowCategoryModal(true);
    };

    const closeModals = () => {
        setShowColorModal(false);
        setShowFileModal(false);
        setShowCategoryModal(false);
        setShowViewModal(false);
        setShowDeleteModal(false); // Add delete modal to close function
        setCurrentAsset(null);
        setIsAddingToCategory(false);
        setColorToEdit(null);
        setFileToEdit(null);
        setViewContent({ type: "", content: "", name: "" });
        setDeleteModalData({ type: "", title: "", asset: null, index: null }); // Reset delete modal data
    };

    const renderAssetItems = (asset) => {
        if (asset.type === 'color') {
            return asset.values.map((color, index) => (
                <Col key={`${asset._id}-${index}`} xs="6" sm="4" md="3" className="mb-3">
                    <ColorCard 
                        hex={color} 
                        name={`${asset.category} ${index + 1}`}
                        onCopyHex={() => handleCopyHex(color)}
                        onEdit={() => handleEditColor(asset, color, index)}
                        onDelete={() => handleDeleteColor(asset, index)}
                    />
                </Col>
            ));
        } else if (asset.type === 'file') {
            return asset.values.map((url, index) => {
                const isFont = asset.category.toLowerCase().includes('font');
                
                return (
                    <Col key={`${asset._id}-${index}`} xs="6" sm="4" md="3" className="mb-3">
                        {isFont ? (
                            <FontCard
                                url={url}
                                name={`${asset.category} ${index + 1}`}
                                text={asset.category}
                                onView={() => handleViewFile(url, asset.category, `${asset.category} ${index + 1}`)}
                                onEdit={() => handleEditFile(asset, url, index)}
                                onDelete={() => handleDeleteFile(asset, index)}
                            />
                        ) : (
                            <ImageCard
                                url={url}
                                name={`${asset.category} ${index + 1}`}
                                onView={() => handleViewFile(url, asset.category, `${asset.category} ${index + 1}`)}
                                onEdit={() => handleEditFile(asset, url, index)}
                                onDelete={() => handleDeleteFile(asset, index)}
                            />
                        )}
                    </Col>
                );
            });
        }
        return null;
    };

    return (
        <>
            <div className="d-flex justify-content-end align-items-center mb-4">
                {/* <h2>Brand Assets</h2> */}
                <Button
                    label="Create New Category"
                    icon={<IoAdd />}
                    variant="transparent"
                    color="primary"
                    size="medium"
                    onClick={handleCreateNewCategory}
                />
            </div>

            <SkeletonLoading loaded={status !== 'pending'} loader={<BrandAssetsTabSkeletonLoader />}>
                {brand_assets?.map((asset) => (
                    <div key={asset._id} className="mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <Heading className="my-0" label={asset.category} variant="heading3" />
                            <MdDeleteOutline className="c-red f-16" onClick={() => handleDeleteCategory(asset._id, asset.category)}/>
                        </div>
                        <Row>
                            {/* Render existing items */}
                            {renderAssetItems(asset)}
                            
                            {/* Add Card */}
                            <Col xs="6" sm="4" md="3" className="mb-3">
                                <AddCard 
                                    onClick={() => 
                                        asset.type === 'color' 
                                            ? handleAddColorToCategory(asset) 
                                            : handleAddFileToCategory(asset)
                                    } 
                                    label={`${asset.type === 'color' ? 'Add color' : 'Upload files to this folder'}`}
                                />
                            </Col>
                        </Row>
                    </div>
                ))}
                
                {brand_assets?.length === 0 && status !== 'pending' && (
                    <div className="text-center py-5">
                        <p>No brand assets found. Create your first category!</p>
                        <Button
                            label="Create First Category"
                            onClick={handleCreateNewCategory}
                        />
                    </div>
                )}
            </SkeletonLoading>

            {/* Add/Edit Color Modal */}
            <AddColorModal
                show={showColorModal}
                setShow={setShowColorModal}
                categoryData={currentAsset}
                isEdit={!!colorToEdit}
                isAddingToCategory={isAddingToCategory}
                colorToEdit={colorToEdit}
            />

            {/* Add/Edit File Modal */}
            <AddFileModal
                show={showFileModal}
                setShow={setShowFileModal}
                categoryData={currentAsset}
                isAddingToCategory={isAddingToCategory}
                fileToEdit={fileToEdit}
            />

            {/* Add New Category Modal */}
            <AddCategoryModal
                show={showCategoryModal}
                setShow={setShowCategoryModal}
            />

            {/* View Modal */}
            <CommonModal
                show={showViewModal}
                setShow={setShowViewModal}
                Component={
                    <div className="text-center">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="mb-0">{viewContent.name}</h4>
                            <FiDownload 
                                className="c-primary f-26 cursor-pointer"
                                onClick={() => handleDownloadFile(viewContent.content, viewContent.name)}
                            />
                        </div>
                        
                        {viewContent.type?.toLowerCase().includes('font') ? (
                            <div>
                                <p>Font Preview:</p>
                                <div style={{ 
                                    fontSize: '24px', 
                                    fontFamily: 'inherit',
                                    padding: '20px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    marginBottom: '20px'
                                }}>
                                    The quick brown fox jumps over the lazy dog<br/>
                                    ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>
                                    abcdefghijklmnopqrstuvwxyz<br/>
                                    1234567890
                                </div>
                            </div>
                        ) : (
                            <img fetchPriority="high" decoding="async"
                                src={viewContent.content} 
                                alt={viewContent.name}
                                style={{ 
                                    maxWidth: '100%', 
                                    maxHeight: '70vh', 
                                    objectFit: 'contain' 
                                }} 
                            />
                        )}
                    </div>
                }
                size="w-600"
            />

            {/* Delete Confirmation Modal */}
            <CommonModal
                show={showDeleteModal}
                setShow={setShowDeleteModal}
                Component={
                    <DeleteModalComponent
                        deleteValueKey={deleteModalData.type}
                        deleteValueTitle={deleteModalData.title}
                        onSubmit={handleDeleteConfirm}
                        setShow={setShowDeleteModal}
                        status={status}
                    />
                }
                size="w-500"
            />
        </>
    );
};

export default BrandAssetsTabComp;