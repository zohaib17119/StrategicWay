import{ memo, useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { useSelector } from "react-redux";
import { handleSelectCategory } from "src/store/apps/categories";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import "react-loading-skeleton/dist/skeleton.css";
import { scroller } from "react-scroll";

function BrandCategories({ category }) {
  const dispatch = useDispatch<AppDispatch>();
  const { selected_category } = useSelector((state: any) => state?.category);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(category[0]?._id || null);
  useEffect(()=>{
    setExpandedCategory(category[0]?._id )
  },[category])
  const toggleCategory = (categoryId: string) => {
    setExpandedCategory((prevExpanded) => {
      return prevExpanded === categoryId ? null : categoryId;
    });
  };

  const scrollToSubCategory = (subCategoryTitle: string) => {
    scroller.scrollTo(subCategoryTitle, {
      duration: 400,
      delay: 1,
      smooth: "easeInOutQuart",
      offset: -200,
      containerId: "containerElement"
    });
  };

  return (
    <>
      <div>
        <ul className={`${global.dflexCenter} ${Styles.mainCategories}`}>
          {category?.map((category: any) => {
            const isExpanded = expandedCategory === category._id;
            return (
              <li
                key={category._id}
                className={`${global.dflexCenter} ${category._id === selected_category?._id ? Styles.active : Styles.hide}`}
                onClick={() => {
                  dispatch(handleSelectCategory(category));
                  toggleCategory(category._id);
                }}
              >
                <span>{category.title}</span>
                <span className={Styles.iconDown}>
                  <MdOutlineArrowForwardIos
                    style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)", transition: '0.4s ease-in-out' }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <div className={Styles.AddPaddingBetweenTheElemnts}>
          {category?.map((category: any) => {
            const isExpanded = expandedCategory === category._id;
            return (
              <ul className={`${Styles.subCategories} ${isExpanded ? Styles.active : Styles.hide}`} key={category._id}>
                {category.subCategories?.map((subCategory: any) => {
                  if (subCategory.title === "Brand Logo") return
                  return (
                    <li key={subCategory._id} onClick={() => scrollToSubCategory(subCategory.title)}>
                      {subCategory.title}
                    </li>
                  );
                })}
              </ul>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default memo(BrandCategories);
