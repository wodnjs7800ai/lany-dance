import Accordion from '../common/Accordion';
import { mockFaqs } from '../../data/mockFaqs';

// FAQ accordion.
export default function FaqSection() {
  const items = mockFaqs.map((f) => ({
    id: f.id,
    title: `Q. ${f.question}`,
    content: <p className="faq-answer">{f.answer}</p>,
  }));

  return <Accordion items={items} />;
}
