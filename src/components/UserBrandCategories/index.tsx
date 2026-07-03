import Styles from "./styles.module.scss";
import { useSelector } from "react-redux";
import { handleSelectCategory } from "src/store/apps/categories";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import "react-loading-skeleton/dist/skeleton.css";
import { scroller } from "react-scroll";
import { useEffect } from "react";

function UserBrandCategories() {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, selected_category } = useSelector((state: any) => state?.category);

  // Auto-select first category if none is selected
  useEffect(() => {
    if (categories?.length > 0 && !selected_category) {
      dispatch(handleSelectCategory(categories[0]));
    }
  }, [categories, selected_category]);

  const scroolFuncton = (div_id: string) => {
    scroller.scrollTo(`${div_id}`, {
      duration: 400,
      delay: 1,
      smooth: "easeInOutQuart",
      offset: -200,
      containerId: "containerElement"
    });
  }

  return (
    <>
      <div>
        <div className={Styles.MainCategory}>
          {categories?.map((category: any) => {
            return (
              <div key={category._id} className={`${Styles.MainCategoryName} ${selected_category?.title === category?.title ? "c-black" : "c-gray"} `} onClick={() => dispatch(handleSelectCategory(category))}>{category.title}</div>
            );
          })}
        </div>
      </div>
      <div>
        <div className={Styles.SubCategory}>
          {selected_category?.subCategories?.map((subCategory: any) => {
            return (
              <div key={subCategory._id} className={`${Styles.SubCategoryName}`} onClick={() => scroolFuncton(subCategory?.title)}>{subCategory.title}</div>
            );
          })}
        </div>
      </div >
    </>
  );
}

export default UserBrandCategories;