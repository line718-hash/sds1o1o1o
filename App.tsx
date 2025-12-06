import React, { useState } from 'react';
import Scene from './components/Scene';
import Overlay from './components/Overlay';
import { InteractionState } from './types';

const App: React.FC = () => {
  const [interactionState, setInteractionState] = useState<InteractionState>(InteractionState.SCATTERED);

  const toggleState = () => {
    setInteractionState((prev) => 
      prev === InteractionState.SCATTERED 
        ? InteractionState.TREE_SHAPE 
        : InteractionState.SCATTERED
    );
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <Scene interactionState={interactionState} />
      <Overlay currentState={interactionState} onToggle={toggleState} />
    </div>
  );
};

export default App;