import React from 'react';
import PossesCardShareModal from 'src/components/common/PossesCardShareModal';
import global from "src/global.module.scss";

interface PossessCampaignsProps {
  subCategories: any[];
  possesCardOnPdfPage?: boolean;
}

const PossessCampaignsPdf: React.FC<PossessCampaignsProps> = ({ subCategories, }) => {
  return (
    <div className="mt-2">
      <div className={`${global.dflexCenter} gap-1`}>
        {subCategories?.map((category) => {
          if (category?.title !== 'Tactics' || category?.title !== 'Campaigns, Activations, and Tactics') return
          return (
            <>
              {category.questions.answers.answer.map((answer) => {
                const position = answer.title === 'Brand Strategy' || answer.title === 'Technology & Digital' ? 'bottom' : 'top';
                return (
                  <PossesCardShareModal
                    key={answer?._id}
                    image={answer?.image}
                    title={answer?.title}
                    description={answer?.description}
                    id={answer?._id}
                    position={position}
                  />
                )
              })}
            </>
          )
        })}
      </div>
    </div>

  );
};

export default PossessCampaignsPdf;
