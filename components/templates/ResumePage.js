import { FONT_STACKS, SECTION_TITLES, SIDE_SECTIONS } from '../../data/templates';
import { initials, lines, rows, splitList } from '../../lib/resumeUtils';

// One A4 resume page. The 15 template components pass different settings (template) into this.

function Bullets({ text }) {
  return (
    <ul>
      {lines(text).map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

function SectionBody({ id, data, template }) {
  if (id === 'summary') return <p>{data.summary}</p>;
  if (id === 'exp') {
    return data.exp.map((e, i) => {
      if (template.fm === 'B') {
        return (
          <div className="e" key={i}>
            <div className="dt">{e.dates}</div>
            <div className="bx">
              <b className="up">{e.co || e.role}</b>
              {e.co && (
                <div>
                  <i>{e.role}</i>
                </div>
              )}
              <Bullets text={e.bul} />
            </div>
          </div>
        );
      }
      if (template.fm === 'E') {
        return (
          <div className="e" key={i}>
            <div className="meta">
              <b>{e.role}</b>
              <div>{e.co}</div>
              <div className="dt2">{e.dates}</div>
            </div>
            <div>
              <Bullets text={e.bul} />
            </div>
          </div>
        );
      }
      return (
        <div className="e" key={i}>
          <div className="dt">{e.dates}</div>
          <div className="bx">
            <div className="ti">
              <b>{e.role}</b>
              {e.co && <span className="co"> · {e.co}</span>}
            </div>
            <Bullets text={e.bul} />
          </div>
        </div>
      );
    });
  }
  if (id === 'edu') {
    return rows(data.edu).map((r, i) => (
      <div className="e" key={i}>
        <div className="dt">{r[2]}</div>
        <div className="bx">
          <b>{r[0]}</b>
          <div>{r[1]}</div>
        </div>
      </div>
    ));
  }
  if (id === 'projects') {
    return rows(data.projects).map((r, i) => (
      <div className="e" key={i}>
        <div className="bx">
          <b>{r[0]}</b>
          {r[2] && <span className="co"> · {r[2]}</span>}
          <div>{r[1]}</div>
        </div>
      </div>
    ));
  }
  if (id === 'skills') {
    return (
      <div className="sk">
        {splitList(data.skills).map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>
    );
  }
  if (id === 'certs') {
    return rows(data.certs).map((r, i) => (
      <div className="li" key={i}>
        <b>{r[0]}</b> <span className="co">{r[1]}</span>
      </div>
    ));
  }
  if (id === 'langs') {
    return rows(data.langs).map((r, i) => (
      <div className="li" key={i}>
        {r[0]} <span className="co">— {r[1]}</span>
      </div>
    ));
  }
  if (id === 'ach') return <Bullets text={data.ach} />;
  if (id === 'int') return <p>{data.int}</p>;
  return null;
}

function Blocks({ ids, data, template }) {
  return ids.map((id) => (
    <section className="sec" key={id}>
      <h4 className="sh">{SECTION_TITLES[id]}</h4>
      <SectionBody id={id} data={data} template={template} />
    </section>
  ));
}

function Header({ data }) {
  const contact = [data.email, data.phone, data.loc, data.web, data.li, data.gh].filter(Boolean);
  return (
    <header className="hdr">
      <div className="hm">
        {data.photo && <div className="ph">{initials(data.name)}</div>}
        <div>
          <div className="nm">{data.name}</div>
          <div className="tt">{data.title}</div>
        </div>
      </div>
      <div className="ct">
        {contact.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
    </header>
  );
}

export default function ResumePage({ template, data, cfg, order, hidden }) {
  const layout = template.L;
  let visible = order.filter((id) => !hidden.includes(id));
  if (template.hoist && visible.includes(template.hoist)) {
    visible = visible.filter((id) => id !== template.hoist);
    visible.splice(visible.indexOf('summary') + 1, 0, template.hoist);
  }
  const only = (ids) => visible.filter((id) => ids.includes(id));
  const except = (ids) => visible.filter((id) => !ids.includes(id));
  const shared = { data, template };

  let body;
  if (layout === 'sideL' || layout === 'sideR') {
    const sideIds = only(template.sl || SIDE_SECTIONS);
    const hasSidebar = template.h === 'side' || sideIds.length > 0;
    body = (
      <div className="bd">
        {hasSidebar && (
          <aside className="sd">
            {template.h === 'side' && <Header data={data} />}
            <Blocks ids={sideIds} {...shared} />
          </aside>
        )}
        <div className="mn">
          <Blocks ids={except(template.sl || SIDE_SECTIONS)} {...shared} />
        </div>
      </div>
    );
  } else {
    let main;
    if (layout === 'label') {
      main = visible.map((id) => (
        <section className="sec lb" key={id}>
          <h4 className="sh">{SECTION_TITLES[id]}</h4>
          <div>
            <SectionBody id={id} {...shared} />
          </div>
        </section>
      ));
    } else if (layout === 'cols') {
      main = (
        <>
          <Blocks ids={only(['summary'])} {...shared} />
          <div className="cl">
            <div className="c1">
              <Blocks ids={only(['exp', 'projects'])} {...shared} />
            </div>
            <div className="c2">
              <Blocks ids={except(['summary', 'exp', 'projects'])} {...shared} />
            </div>
          </div>
        </>
      );
    } else if (layout === 'mix') {
      main = (
        <>
          <Blocks ids={only(['summary', 'exp'])} {...shared} />
          <div className="mc">
            <Blocks ids={except(['summary', 'exp'])} {...shared} />
          </div>
        </>
      );
    } else if (layout === 'foot3') {
      main = (
        <>
          <Blocks ids={except(['certs', 'langs', 'int'])} {...shared} />
          <div className="f3">
            <Blocks ids={only(['certs', 'langs', 'int'])} {...shared} />
          </div>
        </>
      );
    } else if (layout === 'top2') {
      main = (
        <>
          <div className="t2">
            <Blocks ids={only(['summary', 'skills'])} {...shared} />
          </div>
          <Blocks ids={except(['summary', 'skills'])} {...shared} />
        </>
      );
    } else {
      main = <Blocks ids={visible} {...shared} />;
    }
    body = (
      <div className="bd">
        <div className="mn">{main}</div>
      </div>
    );
  }

  const sideClass = layout === 'sideL' ? 'L' : layout === 'sideR' ? 'R' : 0;
  const classes = [
    'pg',
    'h-' + template.h,
    'L-' + layout,
    'c-' + sideClass,
    'f-' + (template.fm || 'A'),
    template.fm === 'C' ? 'dl' : '',
    template.x || '',
    'sb-' + (template.sb || 'n'),
    'hd-' + (cfg.hd || template.hd),
  ]
    .filter(Boolean)
    .join(' ');
  const fontSize = cfg.fs * (template.cmp ? 0.9 : 1);
  const style = {
    '--ac': cfg.ac || template.ac,
    '--fs': fontSize + 'px',
    '--gp': String(cfg.sp * (template.cmp ? 0.75 : 1)),
    '--ff': FONT_STACKS[cfg.ff || template.ff],
  };
  return (
    <div className={classes} style={style}>
      {template.h !== 'side' && <Header data={data} />}
      {body}
    </div>
  );
}
