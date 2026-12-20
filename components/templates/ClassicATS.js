import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 1: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function ClassicATS(props) {
  return <ResumePage template={TEMPLATES[0]} {...props} />;
}
