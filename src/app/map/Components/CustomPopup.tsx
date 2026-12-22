import dayjs from "dayjs";
import { translateBlueprint } from "../BlueprintTranslationService";
import { IMarker } from "../types";
import { Button } from "@/components/ui/button";
import { Popup } from "react-leaflet";
import ItemCard from "@/components/items/ItemCard";
import { TooltipComponent } from "@/components/TooltipComponent";
import { APIBlueprintReward } from "@/types/mapTypes";
import { getTranslationMapName, filterTrackedCategoriesForMarker } from "../TranslationMaps/translationMap";
import { useMapStore } from "../state/mapStore";
import { NO_DATA_STRING } from "@/constants/constants";
import { getEntityRewards, getQuestInfo, getQuestRewards } from "../data/map_marks";

const Rewards = ({ rewards }: { rewards: APIBlueprintReward["rewards"] }) => (
  <div className="text-xs not-italic mt-1 mb-2">
    <div className="font-semibold mb-1">Rewards</div>
    <div className="flex flex-wrap gap-1 items-start">
      {rewards.map(({ item, count }, idx) => (
        <TooltipComponent
          key={idx}
          content={<div className="max-w-[200px]">{item.name}{count > 0 && ` x${count.toLocaleString("en-US")}`}</div>}
        >
          <ItemCard
            item={{
              ...item,
              icon_middle: item.icon,
              icon_small: item.icon,
              attributes_description: "",
              // a count of 0 means the game doesn't state the amount
              ...(count > 0 && { needed: count, value: count }),
            }}
          />
        </TooltipComponent>
      ))}
    </div>
  </div>
);

interface CustomPopupProps {
  marker: IMarker;
  showDescription: boolean;
}
export function CustomPopup({
  marker,
  showDescription,
}: CustomPopupProps) {
  const translation = translateBlueprint(marker.category); // synchronous

  const rewards = getEntityRewards(marker.category, marker.metadata);

  const title = marker.questData?.[0]?.name || getTranslationMapName(marker);
  const toggleEntityCategoryVisited = useMapStore(s => s.toggleEntityCategoryVisited);
  const dbMapData = useMapStore(s => s.dbMapData);

  const entityKey = `e_${marker.mapId}_${marker.entityId}`;
  const visitedSet = dbMapData.visitedEntities[entityKey] || new Set();
  const visitedTimestamps = dbMapData.visitedEntitiesTimestamps[entityKey] || {};
  const matchedCategories = filterTrackedCategoriesForMarker(marker);

  const isLevelDataRefSameAsChildren = marker.levelPlayReferences
    && marker.levelPlayChildren
    && marker.levelPlayReferences.length === 1
    && marker.levelPlayChildren.length === 1
    && marker.levelPlayChildren[0] === marker.levelPlayReferences[0];

  const isQuestDataRefSameAsChildren = marker.questReferences
    && marker.questChildren
    && marker.questReferences.length === 1
    && marker.questChildren.length === 1
    && marker.questChildren[0] === marker.questReferences[0];

  return (
    <Popup autoPan={false}>
      <div className="flex flex-col gap-1">
        <div className="font-bold flex items-center justify-center">
          {title}{showDescription && ` - ${marker.category}`}
        </div>
        {showDescription && (
          <div className="text-xs italic mb-2">
            Translation: {translation}
          </div>
        )}
        {marker.questData && marker.questData.length > 0 && (
          <div className="text-xs italic mb-2">
            {marker.questData.map((quest, idx) => {
              const questRewards = getQuestRewards(quest);
              return (
              <div key={quest.id} className={idx > 0 ? "mt-2 pt-2 border-t border-base-300" : ""}>
                <div className="font-semibold text-primary">{quest.name}</div>
                {quest.chapterName && quest.chapterName !== NO_DATA_STRING && (
                  <div className="font-semibold">Chapter: {quest.chapterName}</div>
                )}
                <div className="text-secondary">{quest.description}</div>
                {questRewards && <Rewards rewards={questRewards} />}
              </div>
              );
            })}
          </div>
        )}
        {marker.questReferences && ((marker.questData && marker.questReferences.find(e => !marker.questData!.find(q => q.id === e.id))) || !marker.questData) && (
          <div className="text-xs italic mb-2">
            Quest Reference of:
            {marker.questReferences.map(e => (
              <div key={e.name} className="text-blue-400">{e.name}</div>
            ))}
          </div>
        )}
        {marker.questChildren && !isQuestDataRefSameAsChildren && ((marker.questData && marker.questChildren.find(e => !marker.questData!.find(q => q.id === e.id))) || !marker.questData) && (
          <div className="text-xs italic mb-2">
            Quest Child of:
            {marker.questChildren.map(e => (
              <div key={e.name} className="text-blue-400">{e.name}</div>
            ))}
          </div>
        )}
        {marker.levelPlayChildren && !isLevelDataRefSameAsChildren && ((marker.levelPlayData && marker.levelPlayChildren.find(e => e.Id !== marker.levelPlayData!.LevelPlayId)) || !marker.levelPlayData) && (
          <div className="text-xs italic mb-2">
            LP Child of:
            {marker.levelPlayChildren.map(e => (
              <div key={e.Key} className="text-blue-400">{`[${e.Type}][${e.Id}][Key: ${e.Key}]`}</div>
            ))}
          </div>
        )}
        {marker.levelPlayReferences && ((marker.levelPlayData && marker.levelPlayReferences.find(e => e.Id !== marker.levelPlayData!.LevelPlayId)) || !marker.levelPlayData) && (
          <div className="text-xs italic mb-2">
            LP Reference of:
            {marker.levelPlayReferences.map(e => (
              <>
                <div key={e.Key} className="text-blue-400">
                  {`[${e.Type}][${e.Id}][Key: ${e.Key}`}
                </div>
                {e.Translations && e.Translations.length > 0 && (
                  <>
                    <span>Steps:</span>
                    <div>
                      {e.Translations.map(([step, translation]) => (
                        <div key={step} className="text-blue-400">
                          {step}: {translation}
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {e.Condition && e.Condition.length > 0 && (
                  <>
                    <span>Conditions:</span>
                    <div>
                      {e.Condition.map(({ Type, PreLevelPlay, PreQuest, PreChildQuest, Config, ExploreLevel }) => {
                        const questName = PreQuest && getQuestInfo(PreQuest)?.name
                          || PreChildQuest?.QuestId && `${getQuestInfo(PreChildQuest.QuestId)?.name} - ${PreChildQuest.ChildQuestId}`
                          || Type === "SystemState" && Config && `[Type: ${Config.Type}, RoadId: ${Config.RoadId}, IsBuilt: ${Config.IsBuilt}]`
                          || Type === "ExploreLevel" && ExploreLevel
                          || NO_DATA_STRING;
                        return (
                          <div key={Type} className="text-blue-400">
                            {Type}: {PreLevelPlay || questName}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </>
            ))}
          </div>
        )}
        {marker.mapMark && title !== marker.mapMark.title && (
          <div className="text-xs italic mb-2">
            {marker.mapMark.title}
          </div>
        )}
        {rewards && <Rewards rewards={rewards} />}
        <div className="bg-base-100 px-3 py-1.5 rounded-lg border border-white/20 font-mono flex gap-3">
          <div className="flex gap-1.5">
            <span className="opacity-50">X</span>
            <span>{marker.displayedX.toFixed(2)}</span>
          </div>
          <div className="flex gap-1.5">
            <span className="opacity-50">Y</span>
            <span>{marker.displayedY.toFixed(2)}</span>
          </div>
          <div className="flex gap-1.5">
            <span className="opacity-50">Z</span>
            <span>{marker.displayedZ.toFixed(2)}</span>
          </div>
        </div>

        {matchedCategories.length > 0 && (
          <div className="flex flex-col gap-1 w-full mt-2">
            {matchedCategories.map(cat => {
              const isVisited = visitedSet.has(cat.key);
              const timestamp = visitedTimestamps[cat.key];
              const timestampDisplay = timestamp
                ? dayjs(timestamp).format("YYYY-MM-DD HH:mm:ss")
                : isVisited
                  ? "Checked before 2026-07-31"
                  : "";
              return (
                <div key={cat.key} className="flex flex-col gap-1 w-full">
                  <Button
                    onClick={() => toggleEntityCategoryVisited(marker, cat.key)}
                  >
                    {isVisited ? "Uncheck" : "Check"}{matchedCategories.length === 1 ? "" : " " + cat.name}
                  </Button>
                  {isVisited && <div className="text-[10px] text-center opacity-70">{timestampDisplay}</div>}
                </div>
              )
            })}
          </div>
        )}
        {showDescription && (
          <div className="max-h-[600px] overflow-scroll">
            {marker.rewards && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                Rewards:
                <pre>{JSON.stringify(marker.rewards, null, 2)}</pre>
              </div>
            )}
            {marker.mapMark && (
              <div className="text-xs italic mb-2">
                Map Mark: {marker.mapMark && JSON.stringify(marker.mapMark)}
              </div>
            )}
            {marker.questData && (
              <details className="mt-2">
                <summary className="cursor-pointer opacity-50 hover:opacity-100">Quest Data (Raw)</summary>
                <pre>{JSON.stringify(marker.questData, null, 2)}</pre>
              </details>
            )}
            {marker.questChildren && (marker.questData && marker.questChildren.find(e => !marker.questData!.find(q => q.id === e.id))) && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                Quest Children:
                <pre>{JSON.stringify(marker.questChildren, null, 2)}</pre>
              </div>
            )}
            {marker.questReferences && (marker.questData && marker.questReferences.find(e => !marker.questData!.find(q => q.id === e.id))) && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                Quest References:
                <pre>{JSON.stringify(marker.questReferences, null, 2)}</pre>
              </div>
            )}
            {marker.levelPlayChildren && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                LP Children:
                <pre>{JSON.stringify(marker.levelPlayChildren, null, 2)}</pre>
              </div>
            )}
            {marker.levelPlayReferences && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                LP References:
                <pre>{JSON.stringify(marker.levelPlayReferences, null, 2)}</pre>
              </div>
            )}
            {marker.levelPlayData && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                LevelPlayData:
                <pre>{JSON.stringify(marker.levelPlayData, null, 2)}</pre>
              </div>
            )}
            {marker.references && (
              <div className="text-xs italic mb-2 overflow-scroll max-h-[200px]">
                References:
                <pre>
                  {JSON.stringify(marker.references, null, 2)}
                </pre>
              </div>
            )}
            <div className="text-xs italic mt-2 overflow-auto max-h-[300px]">
              LevelEntity:
              <pre>{marker.description}</pre>
            </div>
          </div>
        )}
      </div>
    </Popup>
  );
}