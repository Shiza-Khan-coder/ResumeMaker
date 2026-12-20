import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

export default function WaveBanner(props) {
  return <ResumePage template={TEMPLATES[15]} {...props} />;
}