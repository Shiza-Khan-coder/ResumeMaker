import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 9: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Timeline(props) {
  return <ResumePage template={TEMPLATES[8]} {...props} />;
}
