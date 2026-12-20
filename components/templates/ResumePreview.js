import { TEMPLATE_COMPONENTS } from './index';
import { sampleResume } from '../../data/sampleResume';
import { DEFAULT_CFG, DEFAULT_ORDER } from '../../data/templates';

// Draws the chosen template at a given scale (1 = full A4 width of 794px).
export default function ResumePreview({
  templateIndex,
  data = sampleResume,
  cfg = DEFAULT_CFG,
  order = DEFAULT_ORDER,
  hidden = [],
  scale = 1,
}) {
  const Template = TEMPLATE_COMPONENTS[templateIndex];
  return (
    <div className="sc" style={{ width: 794 * scale, height: 1123 * scale, overflow: 'hidden' }}>
      <div
  style={{
    transform: `scale(${scale})`,
    transformOrigin: '0 0',
    width: 794,
    '--tx': cfg.tc || '#23212a',
    '--ac': cfg.ac || '#7c6fd6',
  }}
>
        <Template data={data} cfg={cfg} order={order} hidden={hidden} />
      </div>
    </div>
  );
}
