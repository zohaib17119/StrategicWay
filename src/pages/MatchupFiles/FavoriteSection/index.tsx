import { AiOutlineStar } from 'react-icons/ai';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import WorkspaceFileCard from 'src/components/WorkspaceFileCard';

const FavoriteSection = ({ favoriteFiles, workspace_id }) => {
    if (favoriteFiles?.length) {
        return (
            <div className="mt-4 pt-2">
                <div className="favorits_header_upload dflexCenter">
                    <h2 className="dflexCenter f28 graphik-medium gap-3 ">
                        <span>Favorites</span>
                        <AiOutlineStar className="cursor-pointer" />
                    </h2>
                </div>

                <div className=" w-100">
                    <Swiper
                        modules={[Navigation, Pagination, Scrollbar, A11y]}
                        spaceBetween={15}
                        slidesPerView={3}
                        navigation
                        scrollbar={{ draggable: true }}
                        className="Swiper_workspacefile"
                    >
                        {favoriteFiles?.length
                            ? favoriteFiles?.map((file) => {
                                return (
                                    <SwiperSlide key={file._id}>
                                        <WorkspaceFileCard
                                            file={file}
                                            fileDropdownAlignment="bottomRightQa"
                                            workspaceId={workspace_id}
                                        />
                                    </SwiperSlide>
                                );
                            })
                            : ""}
                    </Swiper>
                </div>
            </div>
        )
    }

    return null
}

export default FavoriteSection