import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 12: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Professional(props) {
  return <ResumePage template={TEMPLATES[11]} {...props} />;
}
