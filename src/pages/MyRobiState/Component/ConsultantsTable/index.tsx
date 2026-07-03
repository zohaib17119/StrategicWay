import React from 'react'
import Heading from 'src/components/common/Heading';
import PaginationComponent from 'src/components/Pagination';
import Styles from './styles.module.scss';
import moment from 'moment';
import { FiEdit } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ConsultantsTable = () => {
    const limit = 10;
   const ConsultantTableData=[
    {
        name: 'Robi',
        phoneNo: '555-147-4567',
        count: '258',
        duration: '9.84'
    },{
        name: 'Robi',
        phoneNo: '555-147-4567',
        count: '258',
        duration: '9.84'
    },{
        name: 'Robi',
        phoneNo: '555-147-4567',
        count: '258',
        duration: '9.84'
    },{
        name: 'Robi',
        phoneNo: '555-147-4567',
        count: '258',
        duration: '9.84'
    },
   ]
  return (
    <>
    <div className={Styles.TableMainWrapper}>
        <table>
          <thead className={Styles.TableHead}>
            <tr>
              <th>
                <Heading
                  label={"Consultant Name"}
                  variant="heading4"
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label={"Phone Number"}
                  variant="heading4"
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label={"Call Count"}
                  variant="heading4"
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label={"Average Duration"}
                  variant="heading4"
                  className="graphik-reg-i c-gray"
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {ConsultantTableData?.map((recording, index) => {
              const duration = moment.duration(recording?.duration, 'seconds');
              const minutes = Math.floor(duration.asMinutes());
              const seconds = Math.floor(duration.seconds());
              const formattedDuration = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

              return (
                <tr key={index} >
                  <td>
                    <Heading
                      label={recording?.name || "N/A"}
                      variant="heading4"
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={recording?.phoneNo || "N/A"}
                      variant="heading4"
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={recording?.count}
                      variant="heading4"
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={formattedDuration}
                      variant="heading4"
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Link to={'/edit-Consultant'}>
                      <FiEdit className='c-primary f20'/>
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody >
        </table>
      </div >
      <div className={`row row-cols-12 my-3 text-center`}>
        <PaginationComponent
          currentPage={1}
          limit={limit}
          setCurrentPage={() => { }}
          total={10}
        />
      </div>
    </>
  )
}

export default ConsultantsTable