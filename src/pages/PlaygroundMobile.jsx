import PlaygroundLogic from '../logic/playgroundLogic.jsx';
import PlaygroundMobile from '../views/PlaygroundMobile.jsx';
import { page } from '../app/mount.jsx';

export default page(PlaygroundLogic, PlaygroundMobile);
