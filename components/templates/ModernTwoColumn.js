import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 2: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function ModernTwoColumn(props) {
  return <ResumePage template={TEMPLATES[1]} {...props} />;
}
