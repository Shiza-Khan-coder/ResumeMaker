import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 4: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Executive(props) {
  return <ResumePage template={TEMPLATES[3]} {...props} />;
}
