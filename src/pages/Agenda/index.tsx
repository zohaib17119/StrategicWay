import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "./WorkspaceAgendas.css";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import WorkspaceHeader from "src/components/WorkspaceHeader";

const index = () => {

  const [params] = useSearchParams();
  const workspace_id = params.get('id');
  const navigate = useNavigate();

  const { getAgendaByWorkspaceId } = useWorkspace();

  useEffect(() => {
    if (!workspace_id) return navigate('/campaign/workspace-list');
    getAgendaByWorkspaceId(workspace_id)
  }, [workspace_id])
  

  return (
    <>
      <WorkspaceHeader />
      <div className="workspace_agenda_main_workspace_agendas_wrepper mt-3">
        <div className="workspace_agendas_wrepper">
          <h3>Templates</h3>
          {/* {
            agenda?.agenda?.length ?
              agenda?.agenda.map((agenda) => {
                return (
                  <div key={agenda._id}>
                      {agenda.agenda}
                  </div>
                )
              })
              : ''
          } */}
          <div className="agendas">
            <Link to={`/workspacesfile/createnewtemplate?id=${workspace_id}`}>
              <div className="new_agendas">
                {/* <FontAwesomeIcon icon={faPlus} className="agendas_plus" /> */}
              </div>
            </Link>
          </div>
        </div>
        {/* <div className="agendacall_section">
          <div className="agendacall_section_cmnt"></div>
          <div className="agendacall_section_vc">
            <Link to="/workspacesfile/videocall">
              <div className="calling_Section">
                <div className="call_img1">
                  <img fetchPriority="high" decoding="async"loading="lazy" src={user2} alt="" />
                </div>
                <div className="call_img2">
                  <img fetchPriority="high" decoding="async"loading="lazy" src={user} alt="" />
                </div>
              </div>
            </Link>
          </div>
          <div className="agendacall_section_chat"></div>
        </div> */}
      </div>
    </>
  );
};

export default index;
