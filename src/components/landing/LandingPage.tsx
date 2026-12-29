import React from 'react';
import { BookTable } from './BookTable';
import { CravingStrip } from './CravingStrip';
import { DrinksBar } from './DrinksBar';
import { FindUs } from './FindUs';
import { KitchenFeasts } from './KitchenFeasts';
import { LandingHero } from './LandingHero';
import { MenuBook } from './MenuBook';
import { PlacePanels } from './PlacePanels';
import { PlayTurf } from './PlayTurf';
import { Stays } from './Stays';
import { Voices } from './Voices';
import { useTable } from './TableContext';

export const LandingPage: React.FC = () => {
  const { lines } = useTable();

  return (
    <>
      <LandingHero />
      <CravingStrip />
      <KitchenFeasts />
      <PlacePanels />
      <MenuBook />
      <BookTable lines={lines} />
      <DrinksBar />
      <PlayTurf />
      <Stays />
      <Voices />
      <FindUs />
    </>
  );
};
