import { createRoot } from 'react-dom/client';
import { preloadAllStudioAssets } from './animations/preloadBus';
import './styles/tokens.css';
import './styles/reset.css';
import './styles/typography.css';
import './styles/layout.css';
import './styles/hero.css';
import './styles/reveal.css';
import './styles/engineering.css';
import './styles/story.css';
import './styles/finish.css';
import { App } from './App';

import './styles/landing.css';
import './styles/assembly.css';

preloadAllStudioAssets();

createRoot(document.getElementById('root')!).render(<App />);
