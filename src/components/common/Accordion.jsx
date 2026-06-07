import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Accordion list. `items` = [{ id, title, content, tag, meta }].
// `singleOpen` keeps only one item open at a time.
export default function Accordion({ items, singleOpen = true, defaultOpenId = null }) {
  const [openIds, setOpenIds] = useState(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (singleOpen) return isOpen ? [] : [id];
      return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  return (
    <ul className="accordion">
      {items.map((item) => {
        const open = openIds.includes(item.id);
        return (
          <li key={item.id} className={`accordion-item ${open ? 'is-open' : ''}`.trim()}>
            <button type="button" className="accordion-head" onClick={() => toggle(item.id)}>
              <span className="accordion-title">
                {item.tag && <span className="accordion-tag">{item.tag}</span>}
                {item.title}
              </span>
              <span className="accordion-head-right">
                {item.meta && <span className="accordion-meta">{item.meta}</span>}
                <ChevronDown size={18} className="accordion-chevron" />
              </span>
            </button>
            {open && <div className="accordion-body">{item.content}</div>}
          </li>
        );
      })}
    </ul>
  );
}
