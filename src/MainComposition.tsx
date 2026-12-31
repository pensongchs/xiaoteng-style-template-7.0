import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import episodeRaw from './episode.json';
import type {EpisodeBlueprint, EpisodeScene} from './types/episode';
import {GlobalFonts, PALETTE, SlimChapterRail, TRANS_OVERLAP, resolveToneColor} from './components/DesignSystem';
import {SubtitleOverlay} from './components/SubtitleOverlay';
import {
  RenderArchiveDiff,
  RenderHostMagazineCard,
  RenderKineticStatement,
  RenderMaterialBanners,
  RenderNewsprintCommunique,
  RenderOpeningHook,
  RenderPrismForkRibbons,
} from './modules/OpeningAndEditorial';
import {
  RenderDivergingBar3D,
  RenderFiscalSankeyFlow,
  RenderPolicyCompassOrbit,
  RenderRateWaterfallPair,
  RenderSlashedConsensus,
  RenderSplitPhotoDuel,
  RenderSwissPressureGauge,
} from './modules/DataAndSplit';
import {
  RenderBrassBalanceScale,
  RenderDualCitySparkHud,
  RenderEconomistLadder3D,
  RenderFramelessFloorLaser,
  RenderIvoryMagazineOutro,
  RenderThreeMaterialPillars,
} from './modules/MacroAndOutro';
import {
  RenderAccordionGallery,
  RenderCausalArcFlow,
  RenderCometTimeline,
  RenderDossierFolder,
  RenderFanDeckShowcase,
  RenderFlipRevealCards,
  RenderHookMontage,
  RenderHookSplitDuel,
  RenderPhotoCalloutStage,
  RenderPipSlideSheet,
  RenderShredEvidenceList,
  RenderSpatialGallery3D,
} from './modules/VisualRichModules';
import {
  RenderAreaEfficiencyBreakdown,
  RenderBuildingElevationLab,
  RenderCommuteTimeVsSpace,
  RenderCostLayerWallet,
  RenderDistrictRadiusRadar,
  RenderDonutBreakdownChart,
  RenderGroupedBarCompare3D,
  RenderHousingLifecycleCurve,
  RenderInspectionChecklistBoard,
  RenderNegotiationPriceLadder,
  RenderRadarScoreDuel,
  RenderRadialMythFlip,
  RenderSunlightSpacingLab,
  RenderWindAcousticFlow,
} from './modules/RealEstateMGModules';

export const episode = episodeRaw as unknown as EpisodeBlueprint;

const renderSceneModule = (scene: EpisodeScene) => {
  switch (scene.module) {
    case 'openingHook':
      return <RenderOpeningHook scene={scene} brand={episode.brand} />;
    case 'hookMontage':
      return <RenderHookMontage scene={scene} />;
    case 'hookSplitDuel':
      return <RenderHookSplitDuel scene={scene} />;
    case 'newsprintCommunique':
      return <RenderNewsprintCommunique scene={scene} />;
    case 'archiveDiff':
      return <RenderArchiveDiff scene={scene} />;
    case 'kineticStatement':
      return <RenderKineticStatement scene={scene} />;
    case 'prismForkRibbons':
      return <RenderPrismForkRibbons scene={scene} />;
    case 'hostMagazineCard':
      return <RenderHostMagazineCard scene={scene} brand={episode.brand} />;
    case 'materialBanners':
      return <RenderMaterialBanners scene={scene} />;
    case 'divergingBar3D':
      return <RenderDivergingBar3D scene={scene} />;
    case 'splitPhotoDuel':
      return <RenderSplitPhotoDuel scene={scene} />;
    case 'photoCalloutStage':
      return <RenderPhotoCalloutStage scene={scene} />;
    case 'accordionGallery':
      return <RenderAccordionGallery scene={scene} />;
    case 'flipRevealCards':
      return <RenderFlipRevealCards scene={scene} />;
    case 'spatialGallery3D':
      return <RenderSpatialGallery3D scene={scene} />;
    case 'fanDeckShowcase':
      return <RenderFanDeckShowcase scene={scene} />;
    case 'pipSlideSheet':
      return <RenderPipSlideSheet scene={scene} />;
    case 'dossierFolder':
      return <RenderDossierFolder scene={scene} />;
    case 'cometTimeline':
      return <RenderCometTimeline scene={scene} />;
    case 'causalArcFlow':
      return <RenderCausalArcFlow scene={scene} />;
    case 'shredEvidenceList':
      return <RenderShredEvidenceList scene={scene} />;
    case 'swissPressureGauge':
      return <RenderSwissPressureGauge scene={scene} />;
    case 'policyCompassOrbit':
      return <RenderPolicyCompassOrbit scene={scene} />;
    case 'rateWaterfallPair':
      return <RenderRateWaterfallPair scene={scene} />;
    case 'fiscalSankeyFlow':
      return <RenderFiscalSankeyFlow scene={scene} />;
    case 'slashedConsensus':
      return <RenderSlashedConsensus scene={scene} />;
    case 'dualCitySparkHud':
      return <RenderDualCitySparkHud scene={scene} />;
    case 'framelessFloorLaser':
      return <RenderFramelessFloorLaser scene={scene} />;
    case 'economistLadder3D':
      return <RenderEconomistLadder3D scene={scene} />;
    case 'brassBalanceScale':
      return <RenderBrassBalanceScale scene={scene} />;
    case 'threeMaterialPillars':
      return <RenderThreeMaterialPillars scene={scene} />;
    case 'ivoryMagazineOutro':
      return <RenderIvoryMagazineOutro scene={scene} brand={episode.brand} />;
    case 'buildingElevationLab':
      return <RenderBuildingElevationLab scene={scene} />;
    case 'sunlightSpacingLab':
      return <RenderSunlightSpacingLab scene={scene} />;
    case 'windAcousticFlow':
      return <RenderWindAcousticFlow scene={scene} />;
    case 'districtRadiusRadar':
      return <RenderDistrictRadiusRadar scene={scene} />;
    case 'commuteTimeVsSpace':
      return <RenderCommuteTimeVsSpace scene={scene} />;
    case 'areaEfficiencyBreakdown':
      return <RenderAreaEfficiencyBreakdown scene={scene} />;
    case 'costLayerWallet':
      return <RenderCostLayerWallet scene={scene} />;
    case 'donutBreakdownChart':
      return <RenderDonutBreakdownChart scene={scene} />;
    case 'groupedBarCompare3D':
      return <RenderGroupedBarCompare3D scene={scene} />;
    case 'radarScoreDuel':
      return <RenderRadarScoreDuel scene={scene} />;
    case 'negotiationPriceLadder':
      return <RenderNegotiationPriceLadder scene={scene} />;
    case 'housingLifecycleCurve':
      return <RenderHousingLifecycleCurve scene={scene} />;
    case 'inspectionChecklistBoard':
      return <RenderInspectionChecklistBoard scene={scene} />;
    case 'radialMythFlip':
      return <RenderRadialMythFlip scene={scene} />;
    default:
      return null;
  }
};

export const MainComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const half = TRANS_OVERLAP / 2;

  const activeScene =
    episode.scenes.find((s) => frame >= s.startFrame && frame < s.endFrame) ?? episode.scenes[episode.scenes.length - 1];

  const isLightSubtitle = Boolean(activeScene?.lightSubtitle || activeScene?.module === 'ivoryMagazineOutro');
  const subtitleAccent = resolveToneColor(activeScene?.subtitleTone ?? 'gold');

  const railChapters = episode.chapters.map((c) => ({
    id: c.id,
    navLabel: c.navLabel,
    startFrame: c.startFrame,
    endFrame: c.endFrame,
    accent: resolveToneColor(c.accentTone ?? 'gold'),
  }));

  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.bgCharcoal, overflow: 'hidden'}}>
      <GlobalFonts />

      {/* Audio Layers (0ms voiceover + 24-cat pitch-varied SFX & 8-track rhythmic/epic studio BGM bed) */}
      {episode.audio.voiceoverSrc && <Audio src={staticFile(episode.audio.voiceoverSrc)} volume={1.0} />}
      {episode.audio.musicSfxBedSrc && <Audio src={staticFile(episode.audio.musicSfxBedSrc)} volume={1.0} />}

      {/* Active scenes with causal transition overlap */}
      {episode.scenes.map((scene) => {
        const enter = scene.inTransition && scene.inTransition !== 'none' ? half : 0;
        const exit = scene.outTransition && scene.outTransition !== 'none' ? half : 0;
        if (frame < scene.startFrame - enter || frame >= scene.endFrame + exit) return null;
        return <React.Fragment key={scene.id}>{renderSceneModule(scene)}</React.Fragment>;
      })}

      {/* Top Warm Obsidian Chapter Progress Rail */}
      <SlimChapterRail chapters={railChapters} />

      {/* Bottom Centered Keyword-Highlighted Subtitle + Live RMS Audio Waveform */}
      <SubtitleOverlay
        captions={episode.captions}
        voiceLevels={episode.voiceLevels ?? []}
        accentColor={subtitleAccent}
        lightTheme={isLightSubtitle}
      />
    </AbsoluteFill>
  );
};
