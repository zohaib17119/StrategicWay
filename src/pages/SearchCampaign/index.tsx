import React, { useState } from 'react'
import './SearchCampaign.css'
import { Link } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdKeyboardArrowUp, MdExpandMore } from "react-icons/md";

const index = () => {
    const [age, setAge] = React.useState(''); //Mui DropDown
    const [bestmatch, setbestmatch] = useState(true)
    const [type, settype] = useState(true)
    const [duration, setduration] = useState(true)
    const [archive, setarchive] = useState(true)

    const handleButtonClick = (e) => {
        if (e === 1) {
            if (bestmatch === false) {
                setbestmatch(true)
            }
            if (bestmatch === true) {
                setbestmatch(false)
            }
        }
        if (e === 2) {
            if (type === false) {
                settype(true)
            }
            if (type === true) {
                settype(false)
            }
        }
        if (e === 3) {
            if (duration === false) {
                setduration(true)
            }
            if (duration === true) {
                setduration(false)
            }
        }
        if (e === 4) {
            if (archive === false) {
                setarchive(true)
            }
            if (archive === true) {
                setarchive(false)
            }
        }
    }
    return (
        <>

            <div className='srch_drpdn'>
                <div className='sech_drpdn_ch'>
                    <div className="best_match" onClick={() => { handleButtonClick(1) }}>
                        <span>Best match</span>
                        {
                            bestmatch ? <MdExpandMore /> : <MdKeyboardArrowUp />
                        }
                        {
                            bestmatch ? <div className="dropdown_content">
                            </div> : <div className="dropdown_content" style={{ display: "block" }}>
                                <p>Best Match</p>
                                <p>Least Viewed</p>
                                <p>Most Liked</p>
                                <p>Most Viewed</p>
                                <p>Newest</p>
                            </div>
                        }
                    </div>
                    <div className="type" onClick={() => { handleButtonClick(2) }}>
                        <span>Type</span>
                        {
                            type ? <MdExpandMore /> : <MdKeyboardArrowUp />
                        }
                        {
                            type ? <div className="dropdown_content">
                               
                            </div> : <div className="dropdown_content" style={{ display: "block" }}>
                                <p>Audio/Video Ads</p>
                                <p>Banner Ads</p>
                            </div>
                        }
                    </div>
                    <div className="duration" onClick={() => { handleButtonClick(3) }}>
                        <span>Duration</span>
                        {
                            duration ? <MdExpandMore /> : <MdKeyboardArrowUp />
                        }
                        {
                            duration ? <div className="dropdown_content">

                            </div> : <div className="dropdown_content" style={{ display: "block" }}>
                                <p>10 Sec</p>
                                <p>10-30 sec</p>
                                <p>30-60 sec</p>
                                <p>60-120 sec</p>
                                <p>120-180 sec</p>
                                <p>180 sec</p>
                            </div>
                        }
                    </div>
                    <div className="archived" onClick={() => { handleButtonClick(4) }}>
                        <span>Archived</span>
                        {
                            archive ? <MdExpandMore /> : <MdKeyboardArrowUp />
                        }
                        {
                            archive ? <div className="dropdown_content">

                            </div> : <div className="dropdown_content" style={{ display: "block" }}>
                                <p>Audio/Video Ads</p>
                                <p>Banner Ads</p>
                            </div>
                        }
                    </div>
                </div>
            </div>
            {/* ===================================================================================================== */}
            {/* Searched Products */}
            <div className='_srch_prdct_pr'>

                {/* Product Details Main Container */}
                <div className='_srch_prdct_details'>
                    <div className='_srch_add_descrptn'>
                        <div className='_srch_prdct_img_pr'>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={"https://stgstretegic.blob.core.windows.net/dashboard-assets/coca-cola.png"} alt="" className='_srch_prdct_img' />
                        </div>
                        <div className='img_descrptn'>
                            <div className='add_dscrptn'>
                                <h6>Audio/Video AD</h6>
                                <p className='dscrptn_para'>
                                    <span>Lorem ipsum dolor sit amet  </span>
                                    <span className='srched_lttr'>Coca-Cola</span>
                                </p>
                            </div>
                            <div className='srched_ad_type'>
                                <p >Display Ad</p>
                                <span>20s</span>
                            </div>
                        </div>
                    </div>

                    {/* Type of Product */}
                    <div className='typ_of_add'>
                        <div className='srch_prdct_social'>
                            <div className='prdct_scal'>9,023 likes</div>|
                            <div className='prdct_scal'>10,950 Views</div>|
                            <div className='prdct_scal'> Posted On 2022 July 22</div>
                        </div>
                        {/* type Of Advertising */}
                        <div className='advtsng_head'>
                            <h6>Type of Advertising :</h6>
                            <p>Display Ads</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Advertising Location/s:</h6>
                            <p>All State</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Gender/s:</h6>
                            <p>All Gender</p>
                        </div>
                        <div className='rd_more'>
                            <h6>Read more</h6>
                        </div>

                        {/* Searched buttons */}


                        <div className='srchd_btns'>
                            <div className='edt_ad_srchd'>
                                <Link to='/campaign/editcampaign'>
                                    <Stack spacing={2} direction="row" >
                                        <Button variant="outlined" className='srched_edt_btn'>Edit ad</Button>
                                    </Stack>
                                </Link>
                            </div>
                            <div className='dlt_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_dlt_btn'>Delete ad</Button>
                                </Stack>
                            </div>
                            <div className='archvd_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_archv_btn'>Archive ad</Button>
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===================================================================================================== */}
            {/* Searched Products */}
            <div className='_srch_prdct_pr'>

                {/* Product Details Main Container */}
                <div className='_srch_prdct_details'>
                    <div className='_srch_add_descrptn'>
                        <div className='_srch_prdct_img_pr'>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={"https://stgstretegic.blob.core.windows.net/dashboard-assets/coca-cola.png"} alt="" className='_srch_prdct_img' />
                        </div>
                        <div className='img_descrptn'>
                            <div className='add_dscrptn'>
                                <h6>Audio/Video AD</h6>
                                <p className='dscrptn_para'>
                                    <span>Lorem ipsum dolor sit amet  </span>
                                    <span className='srched_lttr'>Coca-Cola</span>
                                </p>
                            </div>
                            <div className='srched_ad_type'>
                                <p >Display Ad</p>
                                <span>20s</span>
                            </div>
                        </div>
                    </div>

                    {/* Type of Product */}
                    <div className='typ_of_add'>
                        <div className='srch_prdct_social'>
                            <div className='prdct_scal'>9,023 likes</div>|
                            <div className='prdct_scal'>10,950 Views</div>|
                            <div className='prdct_scal'> Posted On 2022 July 22</div>
                        </div>
                        {/* type Of Advertising */}
                        <div className='advtsng_head'>
                            <h6>Type of Advertising :</h6>
                            <p>Display Ads</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Advertising Location/s:</h6>
                            <p>All State</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Gender/s:</h6>
                            <p>All Gender</p>
                        </div>
                        <div className='rd_more'>
                            <h6>Read more</h6>
                        </div>

                        {/* Searched buttons */}


                        <div className='srchd_btns'>
                            <div className='edt_ad_srchd'>
                                <Stack spacing={2} direction="row" >
                                    <Button variant="outlined" className='srched_edt_btn'>Edit ad</Button>
                                </Stack>
                            </div>
                            <div className='dlt_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_dlt_btn'>Delete ad</Button>
                                </Stack>
                            </div>
                            <div className='archvd_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_archv_btn'>Archive ad</Button>
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===================================================================================================== */}
            {/* Searched Products */}
            <div className='_srch_prdct_pr'>

                {/* Product Details Main Container */}
                <div className='_srch_prdct_details'>
                    <div className='_srch_add_descrptn'>
                        <div className='_srch_prdct_img_pr'>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={"https://stgstretegic.blob.core.windows.net/dashboard-assets/coca-cola.png"} alt="" className='_srch_prdct_img' />
                        </div>
                        <div className='img_descrptn'>
                            <div className='add_dscrptn'>
                                <h6>Audio/Video AD</h6>
                                <p className='dscrptn_para'>
                                    <span>Lorem ipsum dolor sit amet  </span>
                                    <span className='srched_lttr'>Coca-Cola</span>
                                </p>
                            </div>
                            <div className='srched_ad_type'>
                                <p >Display Ad</p>
                                <span>20s</span>
                            </div>
                        </div>
                    </div>

                    {/* Type of Product */}
                    <div className='typ_of_add'>
                        <div className='srch_prdct_social'>
                            <div className='prdct_scal'>9,023 likes</div>|
                            <div className='prdct_scal'>10,950 Views</div>|
                            <div className='prdct_scal'> Posted On 2022 July 22</div>
                        </div>
                        {/* type Of Advertising */}
                        <div className='advtsng_head'>
                            <h6>Type of Advertising :</h6>
                            <p>Display Ads</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Advertising Location/s:</h6>
                            <p>All State</p>
                        </div>
                        <div className='ad_lctn_gndr'>
                            <h6>Gender/s:</h6>
                            <p>All Gender</p>
                        </div>
                        <div className='rd_more'>
                            <h6>Read more</h6>
                        </div>

                        {/* Searched buttons */}
                        <div className='srchd_btns'>
                            <div className='edt_ad_srchd'>
                                <Stack spacing={2} direction="row" >
                                    <Button variant="outlined" className='srched_edt_btn'>Edit ad</Button>
                                </Stack>
                            </div>
                            <div className='dlt_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_dlt_btn'>Delete ad</Button>
                                </Stack>
                            </div>
                            <div className='archvd_ad_srchd'>
                                <Stack spacing={2} direction="row">
                                    <Button variant="outlined" className='srched_archv_btn'>Archive ad</Button>
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default index
