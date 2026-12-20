import ResumePage from './ResumePage';
import { TEMPLATES } from '../../data/templates';

// Template 11: layout settings live in data/templates.js, rendering lives in ResumePage.js
export default function Academic(props) {
  return <ResumePage template={TEMPLATES[10]} {...props} />;
}
