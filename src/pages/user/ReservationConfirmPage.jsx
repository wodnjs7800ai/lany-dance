import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  User,
  Coins,
  Wallet,
  ChevronRight,
} from 'lucide-react';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { formatPoint } from '../../utils/formatPoint';
import { formatSchedule } from '../../utils/formatDate';
import { isRegisterable, getClassPrice, isMultiWeek } from '../../utils/classStatus';

const REQUIRED_TERMS = [
  { id: 'refund', label: '[필수] 환불 및 변경 안내' },
  { id: 'waitlist', label: '[필수] 대기 예약 안내' },
  { id: 'portrait', label: '[필수] 촬영 및 초상권 안내' },
];

export default function ReservationConfirmPage() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { classes, getUserById, isRegistered, registerClass } = useAppData();
  const { showToast } = useToast();
  const [agreed, setAgreed] = useState([]);

  const classItem = classes.find((c) => c.id === classId);
  const liveUser = getUserById(currentUser.id) || currentUser;

  const alreadyRegistered = useMemo(
    () => (classItem ? isRegistered(currentUser.id, classItem.id) : false),
    [classItem, isRegistered, currentUser.id]
  );

  if (!classItem) {
    return (
      <div className="page-container subpage">
        <EmptyState message="신청할 수 없는 수업이에요.">
          <Button variant="outline" onClick={() => navigate('/register')}>
            수업 예약으로 돌아가기
          </Button>
        </EmptyState>
      </div>
    );
  }

  const multiweek = isMultiWeek(classItem);
  const price = getClassPrice(classItem);
  const balance = liveUser.pointBalance;
  const afterBalance = balance - price;
  const insufficient = afterBalance < 0;
  const notAvailable = !isRegisterable(classItem);
  const allAgreed = REQUIRED_TERMS.every((t) => agreed.includes(t.id));
  const canSubmit = allAgreed && !insufficient && !alreadyRegistered && !notAvailable;

  const toggleAll = () => setAgreed(allAgreed ? [] : REQUIRED_TERMS.map((t) => t.id));
  const toggleOne = (id) =>
    setAgreed((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleSubmit = () => {
    if (!canSubmit) return;
    registerClass(currentUser.id, classItem.id);
    showToast('수강신청이 완료되었어요!', 'success');
    navigate('/mypage/classes');
  };

  return (
    <div className="page-container subpage reservation">
      <button type="button" className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> 뒤로
      </button>

      <p className="reservation-eyebrow">수업 신청</p>
      <h1 className="reservation-title">
        {classItem.songTitle} - {classItem.artist}
        {multiweek ? ` <${classItem.weeksLabel}반>` : ''}
      </h1>

      <section className="reservation-card reservation-summary">
        {multiweek ? (
          <div className="reservation-weeks">
            {classItem.sessions.map((s) => (
              <div key={s.week} className="reservation-week">
                <span className="reservation-week-label">{s.week}주차</span>
                <span className="reservation-week-info">
                  {formatSchedule(s.date, s.startTime, s.endTime)} · {s.location?.name}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <Row icon={CalendarDays} label="일시" value={formatSchedule(classItem.date, classItem.startTime, classItem.endTime)} />
            <Row icon={MapPin} label="장소" value={classItem.location?.name} />
          </>
        )}
        <Row icon={User} label="신청자" value={`${liveUser.name} (1인)`} />
        <Row icon={Coins} label="정상 가격" value={formatPoint(price)} />
        {multiweek && (
          <Row
            icon={Coins}
            label="패키지 할인"
            value={`-${formatPoint(classItem.packageDiscount)}`}
          />
        )}
        <div className="reservation-row reservation-row--total">
          <span className="reservation-row-label">
            <Coins size={16} /> 결제 금액
          </span>
          <span className="reservation-total">{formatPoint(price)}</span>
        </div>
      </section>

      <section className="reservation-card">
        <h2 className="reservation-card-title">
          <Wallet size={16} /> 결제 정보
        </h2>
        <div className="reservation-pay-row">
          <span>현재 보유</span>
          <span>{formatPoint(balance)}</span>
        </div>
        <div className="reservation-pay-row">
          <span>포인트 사용</span>
          <span className="is-minus">-{formatPoint(price)}</span>
        </div>
        <div className="reservation-pay-row reservation-pay-row--after">
          <span>결제 후 잔액</span>
          <span className={insufficient ? 'is-minus' : ''}>{formatPoint(afterBalance)}</span>
        </div>
        {insufficient && (
          <p className="reservation-warn">
            포인트가 부족해요. 마이페이지에서 충전 후 다시 시도해 주세요.
          </p>
        )}
      </section>

      <p className="reservation-note">
        ⓘ 1인 1신청 정책입니다. · 1P = 1원, 수강료는 보유 포인트에서 차감됩니다.
      </p>

      <section className="reservation-card">
        <h2 className="reservation-card-title">약관 동의</h2>
        <label className="term-row term-row--all">
          <input type="checkbox" checked={allAgreed} onChange={toggleAll} />
          <span>전체 약관에 동의합니다</span>
        </label>
        {REQUIRED_TERMS.map((t) => (
          <label key={t.id} className="term-row">
            <input type="checkbox" checked={agreed.includes(t.id)} onChange={() => toggleOne(t.id)} />
            <span>{t.label}</span>
            <ChevronRight size={16} className="term-chevron" />
          </label>
        ))}
      </section>

      <div className="reservation-actions">
        <Button variant="outline" onClick={() => navigate(-1)}>
          취소
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={!canSubmit}>
          {alreadyRegistered ? '이미 신청함' : notAvailable ? '신청 불가' : '신청하기'}
        </Button>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="reservation-row">
      <span className="reservation-row-label">
        <Icon size={16} /> {label}
      </span>
      <span className="reservation-row-value">{value}</span>
    </div>
  );
}
