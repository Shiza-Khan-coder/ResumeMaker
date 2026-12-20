import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 7: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Compact(props) {
  return <ResumePage template={TEMPLATES[6]} {...props} />;
}
