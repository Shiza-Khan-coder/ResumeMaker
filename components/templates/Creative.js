import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 6: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Creative(props) {
  return <ResumePage template={TEMPLATES[5]} {...props} />;
}
