import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 8: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Elegant(props) {
  return <ResumePage template={TEMPLATES[7]} {...props} />;
}
