import { AiOutlineStar } from 'react-icons/ai';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import WorkspaceFileCard from 'src/components/WorkspaceFileCard';
import Styles from "./styles.module.scss"

const FavoriteSection = ({ favoriteFiles, workspace_id }) => {
    if (favoriteFiles?.length) {
        return (

            <div>
                <div className={Styles.FolderMainWrapper}>
                    <div className={`${Styles.FolderHeaderMain} dflexCenter f28 graphik-medium gap-3`}>

                        <span>Favorites</span>
                        <AiOutlineStar className="cursor-pointer " />
                    </div>

                    <div className={Styles.FolderSliderMain}>
                        <Swiper
                            modules={[Navigation, Pagination, Scrollbar, A11y,]}
                            spaceBetween={15}
                            breakpoints={
                                {
                                    1800: { slidesPerView: 3, },
                                    1600: { slidesPerView: 3, },
                                    1024: { slidesPerView: 3, },
                                    700: { slidesPerView: 2, },
                                }}
                            navigation
                            scrollbar={{ draggable: true }}
                            className="WorkspaceFolderSwiper"
                        >
                            {favoriteFiles?.length ? favoriteFiles?.map((file, index) => {
                                return (
                                    <SwiperSlide key={file?._id} >
                                        <WorkspaceFileCard
                                            file={file}
                                            fileDropdownAlignment="bottomRightQa"
                                            workspaceId={workspace_id}
                                        />
                                    </SwiperSlide>
                                );
                            }) : null}
                            <div className="mt-3" ></div>
                        </Swiper>
                    </div>
                </div >


            </div>

        )
    }

    return null
}

export default FavoriteSection