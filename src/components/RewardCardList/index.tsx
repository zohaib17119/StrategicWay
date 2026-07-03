
import React, { useEffect } from "react";
import SkeletonLoading from "src/components/SkeletonLoading";
import RewardCard from "src/components/RewardCard";
import RewardCardListLoader from "../SkeltonLoaders/RewardCardListLoader";
import { useAuth } from "src/hooks/useAuth";

interface RewardCardListProps {
  status: string;
  filteredBrands: Array<any>;
  giftCards: any;
  selectedOption: any;
  searchText: any;
}

const RewardCardList: React.FC<RewardCardListProps> = ({ status, filteredBrands, giftCards, selectedOption, searchText }) => {
      const { permission, user, } = useAuth();
  

  const [removedNested, setRemovedNested] = React.useState<any>([])
  const removingNested = async () => {
    let arr = []
      filteredBrands?.map(async (elements, i) => {
        elements.items.map(async (item, j) => {
        const uniqueKey = `rewardCard_${i}_${j}`;
          arr.push({
          key: uniqueKey,
          imageSrc: elements.imageUrls["1200w-326ppi"],
          cardName: item.rewardName,
          cardTitle: item.faceValue || 100,
          points: permission["rewardsAdmin"] ? giftCards?.points.points : giftCards?.points.pointsToReedem,
          buttonLabel: "Redeem",
          utid: item?.utid
        })
      })
    })

    if (selectedOption?.value == 2) {
      arr = arr.sort(({ cardTitle: a }, { cardTitle: b }) => a - b);
      return (arr)

    }
    if (selectedOption?.value == 3) {
      arr = arr.sort(({ cardTitle: a }, { cardTitle: b }) => b - a);
      return (arr)

    } else {
      return (arr)
    }

  }
  const setSelectedFor = async () => {
    let arr = await removingNested()
    setRemovedNested(arr)
  }

  const filterCards = () => {
    const filtered = removedNested.filter((card) => {
      const combinedText = `${card.cardTitle} ${card.cardName}`.toLowerCase();
      return combinedText.includes(searchText.toLowerCase());
    });
    return filtered;
  };


  useEffect(() => {
    setSelectedFor()
  }, [selectedOption])

  return (
    <SkeletonLoading loaded={status === "loaded"} loader={<RewardCardListLoader />}>
      {filterCards().length > 0 ? (
        filterCards().map((elements, i) => {
          return (
            <RewardCard
              key={elements.uniqueKey}
              imageSrc={elements.imageSrc}
              cardName={elements.cardName}
              cardTitle={elements.cardTitle ? `${elements.cardTitle * 100} pts` : "10000 pts"}
              points={elements?.points}
              buttonLabel={elements.buttonLabel}
              utid={elements.utid}
            />
          )
        })
      ) : (
        <p>No matching data found</p>
      )}

    </SkeletonLoading>
  );
};

export default RewardCardList;