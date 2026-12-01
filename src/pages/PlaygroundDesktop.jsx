import PlaygroundLogic from '../logic/playgroundLogic.jsx';
import PlaygroundDesktop from '../views/PlaygroundDesktop.jsx';
import { page } from '../app/mount.jsx';

export default page(PlaygroundLogic, PlaygroundDesktop);
