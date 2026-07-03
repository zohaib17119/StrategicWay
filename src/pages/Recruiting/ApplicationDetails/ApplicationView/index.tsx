import moment from "moment";
import { TbDownload } from "react-icons/tb";
import "./ApplicationView.css";
import Button from 'src/components/common/Button'

const ApplicationView = ({ candidateApplicationDetail }) => {
  return (
    <div className="applicantJobDetailsTable">
      <div className="candidateDetails">
        <table>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Job</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.jobId?.jobTitle}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription"> Date Applied</td>
            <td className="__candidateEntities__">
              {" "}
              {moment(candidateApplicationDetail?.createdAt)?.format(
                "MM-DD-YYYY"
              )}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Application Source</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.applicationSource}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Name</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.applicantName}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Email</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.email}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Location</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.location?.formattedAddress}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Phone Number</td>
            <td className="__candidateEntities__">
              {candidateApplicationDetail?.phoneNumber}
            </td>
          </tr>
          <tr className="candidateDescriptionTbaleRow">
            <td className="candidateDescription">Status</td>
            <td className="__candidateEntities__">
              <select className="offerletter_select" disabled={true}>
                <option value=""> {candidateApplicationDetail?.status}</option>
                <option value="">Pending</option>
                <option value="">Accepted</option>
                <option value="">Declined</option>
              </select>
            </td>
          </tr>
          {String(candidateApplicationDetail?.coverLetter)?.includes(
            "https"
          ) ? (
            <>
              <div className="mt-5 d-flex align-item-center">
                <a href={candidateApplicationDetail?.coverLetter}>
                  <Button
                    label=" Download Cover Letter"
                    color="secondary"
                    icon={<TbDownload />}
                    iconLocation="before"
                    size="medium"
                    type="button"
                  />
                </a>
                <a href={candidateApplicationDetail?.resume} download>
                  <Button
                    label=" Download Resume"
                    color="primary"
                    icon={<TbDownload />}
                    iconLocation="before"
                    size="medium"
                    type="button"
                  />
                </a>
              </div>
            </>
          ) : (
            <>
              {/* <tr className="employee_description_tr">
                <td className="candidateDescription">Cover Letter</td>
                <td
                  className="__employee__ OverflowCoverLetter"
                  dangerouslySetInnerHTML={{
                    __html: candidateApplicationDetail?.coverLetter,
                  }}
                />
              </tr> */}
              <tr>
                <td className="employee_description">Cover Letter</td>
                <td    className="__employee__ OverflowCoverLetter" >
                  <div style={{ height: "20vh", overflow: "scroll" }}>
                  {candidateApplicationDetail?.coverLetter}
                  {/* Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate cum nam porro repudiandae magnam optio blanditiis in, voluptas obcaecati at, tenetur quis odit. Illo libero suscipit nam ab nulla harum id neque dolorum eius ullam quisquam aliquam vero a consequatur voluptate unde reiciendis, rem perferendis consectetur officia ratione non quasi rerum? Laboriosam quidem, cum eius quisquam ratione culpa repellendus nihil quasi, commodi optio voluptates, exercitationem totam voluptate. Tempora quos, voluptate, nisi dicta mollitia nostrum eos amet perspiciatis illo, asperiores neque sed aliquid magni dignissimos iste ex magnam nobis laudantium quam! Excepturi dolores doloribus tempore laboriosam, mollitia consequuntur laudantium! Ullam molestias qui maxime neque beatae quia assumenda culpa est vel, quod debitis atque ipsam obcaecati. Consequuntur quod perferendis itaque ipsa ipsum necessitatibus quisquam explicabo. Expedita voluptatibus placeat repellendus. Reprehenderit, dolorem voluptates molestias placeat tempore saepe eaque, beatae aspernatur qui repellat magnam fugit in ut. Ut voluptas nulla magni pariatur eum! Iusto vero, nemo, quidem mollitia dolore harum accusamus distinctio quia eligendi at eum nisi obcaecati vitae est ratione perspiciatis aliquid sint aspernatur tenetur! Temporibus dignissimos earum, minima illo possimus deleniti sed, ratione vel fugiat aspernatur totam unde? Enim officia unde iusto illo culpa ratione delectus? Deserunt laboriosam beatae nostrum facilis perferendis nam labore, unde debitis, fuga iusto eveniet ratione. Quibusdam unde vero dicta dolorem distinctio expedita nesciunt, commodi nam animi tempore, repellendus nobis ut. Exercitationem quas similique beatae sed autem atque cumque, quaerat quisquam itaque minus sequi, voluptatum, nemo perspiciatis facere veniam rem. Ex fugiat animi aliquam deserunt autem voluptates, voluptas ab quia quis qui, cumque labore, temporibus nesciunt? Ducimus error esse soluta obcaecati aspernatur beatae nam saepe doloribus incidunt omnis laudantium, numquam corrupti sint rerum, rem optio voluptates earum in molestias perferendis minima quisquam amet? Nemo, facilis? Aspernatur vero doloremque dolorum magni, reprehenderit voluptatibus eligendi excepturi atque, velit aut cum, minima quidem fugiat! Velit nostrum sequi exercitationem minima suscipit animi unde, saepe beatae voluptatum inventore amet voluptates quia labore quas facere reprehenderit maiores, expedita incidunt quis vel ab molestiae molestias. Deleniti sit, atque nesciunt blanditiis laudantium nam cumque non. Reprehenderit in numquam earum voluptas distinctio tempore id laborum nisi rem, non, natus sint ut ipsa eveniet! Aliquam obcaecati necessitatibus maxime delectus numquam in sapiente repellendus similique unde sed? Unde optio quam cupiditate, nulla laborum maiores similique harum, corrupti et, numquam rem? Odit iusto a nobis cumque voluptas possimus perspiciatis repellendus beatae soluta sed atque laboriosam explicabo, tempora corporis sapiente aliquid fugiat nulla blanditiis, veniam ab. Eius, impedit ipsa! Aliquam ut eum perspiciatis natus dolorum voluptatem sunt porro error, quisquam, nulla vitae praesentium! Quod ea assumenda asperiores est nostrum blanditiis! Iure at, ipsam quaerat optio, sint corrupti obcaecati aspernatur adipisci expedita omnis veritatis commodi, nobis provident fuga quia qui nulla deleniti accusantium non! Illum voluptates fuga inventore maiores nam? Molestiae dolore asperiores sapiente? Ratione nemo enim aut odio optio vero veritatis culpa quam modi adipisci? Neque ducimus aspernatur beatae temporibus, delectus quasi officia quia eaque quidem? Dolorum doloribus sed voluptate ipsum quia exercitationem odio asperiores iste corporis ratione dicta, similique quas? */}
                  </div>
                  </td>

              </tr>
              {/* <div className="d-flex w-full justify-content-between">
                <div>Cover Letter</div>
                <div>Cover Letter</div>

              </div> */}
              <div className="app_btns_con mt-5">
                <a href={candidateApplicationDetail?.resume} download>
                  <Button
                    label=" Download Resume"
                    color="primary"
                    icon={<TbDownload />}
                    iconLocation="before"
                    size="medium"
                    type="button"
                  />
                </a>
              </div>
            </>
          )}
        </table>
      </div>
    </div>
  );
};

export default ApplicationView;
