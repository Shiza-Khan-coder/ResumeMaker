import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 5: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function DeveloperTech(props) {
  return <ResumePage template={TEMPLATES[4]} {...props} />;
}
