import { useState } from 'react';
import { Instagram } from 'lucide-react';
import Modal from '../../components/common/Modal';
import { legalDocs } from '../../data/mockLegal';
import { STUDIO_LINKS } from '../../utils/constants';

const LINKS = [
  { key: 'terms', label: '이용약관' },
  { key: 'refund', label: '환불 정책' },
  { key: 'privacy', label: '개인정보 처리방침' },
];

export default function Footer() {
  const [openDoc, setOpenDoc] = useState(null);
  const doc = openDoc ? legalDocs[openDoc] : null;

  return (
    <footer className="user-footer">
      <div className="user-footer-inner">
        <strong className="user-footer-brand">라니댄스 · LANY DANCE</strong>

        <nav className="user-footer-links">
          {LINKS.map((l) => (
            <button key={l.key} type="button" onClick={() => setOpenDoc(l.key)}>
              {l.label}
            </button>
          ))}
          <a href={STUDIO_LINKS.instagram} target="_blank" rel="noreferrer" className="user-footer-ig">
            <Instagram size={15} /> Instagram
          </a>
        </nav>

        <div className="user-footer-biz">
          <p>상호: 라니댄스 | 대표: 조해란 | 사업자등록번호: 660-20-02259</p>
          <p>문의: 인스타그램 DM</p>
          <p className="user-footer-copy">© 2026 LANY DANCE. All rights reserved.</p>
        </div>
      </div>

      <Modal open={Boolean(doc)} onClose={() => setOpenDoc(null)} title={doc?.title}>
        <p className="legal-body">{doc?.body}</p>
      </Modal>
    </footer>
  );
}
