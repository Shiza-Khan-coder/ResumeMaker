import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 13: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function CleanSidebar(props) {
  return <ResumePage template={TEMPLATES[12]} {...props} />;
}
