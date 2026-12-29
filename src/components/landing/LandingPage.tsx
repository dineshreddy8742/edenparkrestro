import React from 'react';
import { CravingStrip } from './CravingStrip';
import { FindUs } from './FindUs';
import { KitchenFeasts } from './KitchenFeasts';
import { LandingHero } from './LandingHero';
import { MenuBook } from './MenuBook';
import { PlacePanels } from './PlacePanels';
import { PlayTurf } from './PlayTurf';
import { Stays } from './Stays';
import { Voices } from './Voices';

export const LandingPage: React.FC = () => {
  return (
    <>
      <LandingHero />
      <CravingStrip />
      <KitchenFeasts />
      <PlacePanels />
      <MenuBook />
      <PlayTurf />
      <Stays />
      <Voices />
      <FindUs />
    </>
  );
};
