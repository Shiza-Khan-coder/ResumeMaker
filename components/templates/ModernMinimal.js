import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 14: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function ModernMinimal(props) {
  return <ResumePage template={TEMPLATES[13]} {...props} />;
}
