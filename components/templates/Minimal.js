import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 3: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Minimal(props) {
  return <ResumePage template={TEMPLATES[2]} {...props} />;
}
