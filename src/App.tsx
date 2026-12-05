import { AppProvider } from './lib/app';
import { useRoute } from './lib/router';
import { Game } from './screens/Game';
import { Home } from './screens/Home';
import { Parents } from './screens/Parents';
import { Stories } from './screens/Stories';

function Screen() {
  const route = useRoute();
  switch (route.name) {
    case 'stories':
      return <Stories />;
    case 'play':
      return <Game id={route.id} pieces={route.pieces} />;
    case 'parents':
      return <Parents />;
    default:
      return <Home />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Screen />
    </AppProvider>
  );
}
