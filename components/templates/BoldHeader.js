import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 10: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function BoldHeader(props) {
  return <ResumePage template={TEMPLATES[9]} {...props} />;
}
