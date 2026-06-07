import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, QrCode } from 'lucide-react';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Modal from '../../components/common/Modal';
import RegisteredClassList from '../../components/user/RegisteredClassList';
import CompletedClassList from '../../components/user/CompletedClassList';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { REGISTRATION_STATUS } from '../../utils/constants';

const TABS = [
  { value: 'upcoming', label: '신청한 수업' },
  { value: 'completed', label: '수강완료' },
];

export default function MyClassesPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { classes, registrations, cancelClass } = useAppData();
  const { showToast } = useToast();
  const [tab, setTab] = useState('upcoming');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [qrTarget, setQrTarget] = useState(null);

  const { upcoming, completed } = useMemo(() => {
    const mine = registrations
      .filter((r) => r.userId === currentUser.id)
      .map((r) => ({ registration: r, classItem: classes.find((c) => c.id === r.classId) }))
      .filter((row) => row.classItem);
    return {
      upcoming: mine.filter(
        (row) => row.registration.status === REGISTRATION_STATUS.REGISTERED
      ),
      completed: mine.filter(
        (row) => row.registration.status === REGISTRATION_STATUS.COMPLETED
      ),
    };
  }, [registrations, classes, currentUser.id]);

  const confirmCancel = () => {
    cancelClass(cancelTarget.id);
    showToast('수강신청이 취소되었어요. 포인트가 환불됩니다.', 'success');
    setCancelTarget(null);
  };

  return (
    <div className="page-container subpage">
      <button type="button" className="back-link" onClick={() => navigate('/mypage')}>
        <ArrowLeft size={18} /> 마이 페이지
      </button>
      <h1 className="page-title">내가 신청한 수업</h1>

      <div className="filter-tabs">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            className={tab === t.value ? 'filter-tab is-active' : 'filter-tab'}
            onClick={() => setTab(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'upcoming' ? (
        <RegisteredClassList
          items={upcoming}
          onCancel={setCancelTarget}
          onShowQr={setQrTarget}
        />
      ) : (
        <CompletedClassList items={completed} />
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={confirmCancel}
        title="수강 취소"
        message="이 수업을 취소하시겠어요? 사용한 포인트가 환불됩니다."
        confirmLabel="취소하기"
        confirmVariant="danger"
        cancelLabel="닫기"
      />

      <Modal open={Boolean(qrTarget)} onClose={() => setQrTarget(null)} title="QR 입장권" size="sm">
        <div className="qr-ticket">
          <div className="qr-ticket-code">
            <QrCode size={120} />
          </div>
          <p className="qr-ticket-title">
            {qrTarget?.artist} - {qrTarget?.songTitle}
          </p>
          <p className="qr-ticket-note">입장 시 데스크에서 QR을 보여주세요.</p>
        </div>
      </Modal>
    </div>
  );
}
