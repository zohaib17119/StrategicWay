import { useEffect, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { IoAdd } from "react-icons/io5";
import { toast } from "react-toastify";
import Styles from "./styles.module.scss";
import { FiMoreHorizontal } from "react-icons/fi";
import { Dropdown } from "react-bootstrap";
// Modal
import AddCategoryModal from "src/components/Workspace/BrandAsset/AddCategoryModal";
import WorkspaceFileCard from "src/components/WorkspaceFileCard";
import { RootState, useAppSelector } from "src/store";

const BrandAssetsTab = () => {
  const {
    getBrandAssets,
    deleteBrandAssets,
  } = useWorkspace();

  const brand_assets = useAppSelector((state : RootState) => state.Workspace.brand_assets);

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState({});

  useEffect(() => {
    getBrandAssets();
  }, []);

  const deleteCategory = async (data) => {
    if (data.categoryData?._id) {
      await deleteBrandAssets(data.categoryData?._id);
    }
  };

  const editCategory = (data) => {
    setSelectedCategory(data.categoryData);
    setShowCategoryModal(true);
  };

  const CategoryItemDropdown = (categoryData) => {
    return (
      <Dropdown className="m-0 justify-content-end" placement="auto">
        <Dropdown.Toggle
          variant="transparent"
          id={`dropdown-${categoryData?._id}`}
          className="dropdown-qambar m-0 p-0"
        >
          <FiMoreHorizontal className="c-gray" />
        </Dropdown.Toggle>

        <Dropdown.Menu align="end">
          <Dropdown.Item onClick={() => editCategory(categoryData)} className="f14 c-gray">Edit</Dropdown.Item>
          <Dropdown.Item onClick={() => deleteCategory(categoryData)} className="f14 c-secondary">Delete</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    );
  }

  const copyHexCode = (obj) => {
    if (obj?.categoryData) {
      navigator.clipboard.writeText(obj.categoryData);
      toast.info("Hex code copied to clipboard.");
    }
  }

  const CategorySubItemDropdown = (categoryData) => {
    return (
      <Dropdown className="m-0 justify-content-end" placement="auto">
        <Dropdown.Toggle
          variant="transparent"
          id={`dropdown-${categoryData?._id}`}
          className="dropdown-qambar m-0 p-0"
        >
          <FiMoreHorizontal className="c-gray" />
        </Dropdown.Toggle>

        <Dropdown.Menu align="end">
          <Dropdown.Item onClick={() => copyHexCode(categoryData)} className="f14 c-gray">Copy Hex Code</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    );
  }

  // reset selected category when modal is closed
  useEffect(() => {
    if (!showCategoryModal) {
      setSelectedCategory({});
    }
  }, [showCategoryModal]);

  return (
    <div className={Styles.brnad_assets_inner}>
      <AddCategoryModal
        show={showCategoryModal}
        setShow={setShowCategoryModal}
        handleClick={() => setShowCategoryModal(false)}
        categoryData={selectedCategory}
      />

      <div onClick={() => setShowCategoryModal(true)} className="dflexCenter cursor-pointer gap-2">
        <span className="fw-medium">Add New Category</span>{" "}
        <span className="c-primary f22 cursor-pointer">
          <IoAdd />
        </span>{" "}
      </div>

      {
        brand_assets?.length > 0 ? brand_assets?.map((category, index) => {
          return (
            <div key={index} className="mt-2">
              {
                category.type && category.values?.length > 0 && (
                  <>
                    <p className="d-flex align-items-center justify-content-between text-capitalize gap-2 mt-4 pt-2">
                      <span>{category.category}</span>
                      <CategoryItemDropdown categoryData={category} />
                    </p>
                    <div className="mt-2">
                      {category.type === "color" && category?.values?.map((item, index) => {
                        return (
                          <section key={index} className={`d-flex align-items-center mt-2 gap-2`}>
                            <div className={`d-flex align-items-center`}>
                              <div
                                style={{ background: `${item}`, backgroundColor: `${item}` }}
                                className={Styles.color_round}
                              ></div>
                              <span className="f14 graphik-reg ms-2">{item}</span>
                            </div>
                           <CategorySubItemDropdown categoryData={item} />
                          </section>
                        );
                      })}

                      {category.type === 'file' ? (
                        (
                          category?.values?.map((item, index) => {
                            return (
                              <div key={index} className={`mt-2`}>
                                <WorkspaceFileCard file={item} variant="small" />
                              </div>
                            );
                          }))

                      ) : ""}


                      {category.type === 'text' && category?.values?.map((item, index) => {
                        return (
                          <li className={`graphik-reg`} key={`list-item-${index}`}>{item}</li>
                        )
                      })}
                    </div>
                  </>
                )
              }
            </div>
          );
        }) : <span className="d-flex f22 my-3 justify-content-center">No Category Found!</span>
      }


      {/* {brand_assets ? (
        <div className="mt-2">
          {brand_assets.map((color, index) => {
            return (
              <div key={index} className={`mt-2 dflexCenter gap-2`}>
                <div
                  className={Styles.color_round}
                  style={{ backgroundColor: `${color}` }}
                ></div>
                <span className="f14">{color}</span>
              </div>
            );
          })}
        </div>
      ) : (
        "No Brand Colors"
      )} */}
      {/* LOGOS  */}
      {/* <p className="dflexCenter gap-2 mt-4 pt-2">
        <span>Brand Logos</span>{" "}
        <span className="c-primary f22 cursor-pointer">
          <IoAdd />
        </span>{" "}
      </p> */}
      {/* {brand_assets?.logos?.length ? (
        <div className="mt-2">
          {brand_assets?.logos?.map((logo, index) => {
            return (
              <div
                key={index}
                className={`${globalStyles.cardboxshadowqa} ${Styles.brand_logos} mt-3`}
              >
                <div className={Styles.logo_img}>
                  <img fetchPriority="high" decoding="async"loading="lazy" src={logo} alt="logo" />
                </div>
                <div className="py-2 dflexCenter gap-2">
                  <p className="f12">logo{index + 1}.png</p>
                  <span className="f12 cursor-pointer">
                    <FileOptionsDropdown id={`logo${index + 1}`} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        "No Brand Logos"
      )} */}

      {/* FONTS  */}
      {/* <p className="dflexCenter gap-2 mt-4 pt-2">
        <span>Brand fonts</span>{" "}
        <span className="c-primary f22 cursor-pointer">
          <IoAdd />
        </span>{" "}
      </p>
      <div
        className={`${globalStyles.cardboxshadowqa} ${Styles.brand_logos} mt-3`}
      >
        <div className={`${Styles.logo_img} dflexCenter`}>
          <p className="f24">Graphik</p>
        </div>
        <div className="py-2 dflexCenter gap-2">
          <p className="f12">graphik.ttf</p>
          <span className="f12 cursor-pointer">
            <FileOptionsDropdown id="fonts" />
          </span>
        </div>
      </div> */}
      {/* {
                brand_assets?.fonts?.length ?
                    <div className="mt-2">
                        {
                            brand_assets?.fonts?.map((font, index) => {
                                return (
                                    <div key={index} className={`${Styles.brand_logos} mt-3`}>
                                        <div className={`${Styles.logo_img} dflexCenter`}>
                                            <p className="f24">Graphik</p>
                                        </div>
                                        <div className="py-2 dflexCenter gap-2">
                                            <p className="f12">graphik.ttf</p>
                                            <span className="f12 cursor-pointer">
                                            <FiMoreHorizontal /></span>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                    : 'No Brand fonts'
            } */}


    </div>
  );
};

export default BrandAssetsTab;
