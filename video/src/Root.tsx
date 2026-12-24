import { Composition, Folder } from 'remotion';
import { SQUARE } from './linkedin-workshop/parts';
import { DURATION as LI_DURATION, LinkedInWorkshop, SCENES as LI } from './linkedin-workshop/Video';
import { Overgangen, OVERGANGEN_DURATION } from './Overgangen';
import { Scene1Herkenning } from './scenes/Scene1Herkenning';
import { Scene2Denken } from './scenes/Scene2Denken';
import { Scene3Prompten } from './scenes/Scene3Prompten';
import { Scene4Team } from './scenes/Scene4Team';
import { SCENES, Video, VIDEO_DURATION } from './Video';

const size = { fps: 30, width: 1920, height: 1080 };

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={VIDEO_DURATION} {...size} />
    <Composition id="Video-EN" component={Video} durationInFrames={VIDEO_DURATION} defaultProps={{ lang: 'en' as const }} {...size} />
    <Composition id="Scene1" component={Scene1Herkenning} durationInFrames={SCENES.s1} {...size} />
    <Composition id="Scene2" component={Scene2Denken} durationInFrames={SCENES.s2} {...size} />
    <Composition id="Scene3" component={Scene3Prompten} durationInFrames={SCENES.s3} {...size} />
    <Composition id="Scene4" component={Scene4Team} durationInFrames={SCENES.s4} {...size} />
    <Folder name="linkedin-workshop">
      <Composition id="LinkedInWorkshop" component={LinkedInWorkshop} durationInFrames={LI_DURATION} {...SQUARE} />
      {LI.map(({ id, C, dur }) => (
        <Composition key={id} id={id} component={C} durationInFrames={dur} {...SQUARE} />
      ))}
    </Folder>
    <Folder name="Hulpmiddelen">
      <Composition id="Overgangen" component={Overgangen} durationInFrames={OVERGANGEN_DURATION} {...size} />
    </Folder>
  </>
);
