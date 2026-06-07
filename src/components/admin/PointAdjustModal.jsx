import { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import SelectBox from '../common/SelectBox';
import { POINT_TYPE, POINT_TYPE_LABEL } from '../../utils/constants';
import { formatPoint } from '../../utils/formatPoint';

const TYPE_OPTIONS = [
  { value: POINT_TYPE.CHARGE, label: POINT_TYPE_LABEL.charge },
  { value: POINT_TYPE.USE, label: POINT_TYPE_LABEL.use },
  { value: POINT_TYPE.REFUND, label: POINT_TYPE_LABEL.refund },
  { value: POINT_TYPE.EVENT, label: POINT_TYPE_LABEL.event },
  { value: POINT_TYPE.ADJUST, label: POINT_TYPE_LABEL.adjust },
];

// Modal for adjusting a member's points (charge / use / refund / event / adjust).
export default function PointAdjustModal({ open, member, histories = [], onClose, onSubmit }) {
  const [type, setType] = useState(POINT_TYPE.CHARGE);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  if (!member) return null;

  const handleSubmit = () => {
    const value = Number(amount);
    if (!value || value <= 0) return;
    onSubmit({ userId: member.id, type, amount: value, reason });
    setAmount('');
    setReason('');
    setType(POINT_TYPE.CHARGE);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="포인트 조정"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            확인
          </Button>
        </>
      }
    >
      <div className="point-adjust">
        <div className="point-adjust-summary">
          <span>{member.name} 회원</span>
          <strong>현재 {formatPoint(member.pointBalance)}</strong>
        </div>

        <SelectBox
          label="조정 타입"
          options={TYPE_OPTIONS}
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <FormInput
          label="조정 포인트"
          type="number"
          min="0"
          placeholder="예: 100000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <FormInput
          label="사유 메모"
          placeholder="예: 10만원 입금 확인"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        {histories.length > 0 && (
          <div className="point-adjust-history">
            <p className="form-label">최근 포인트 이력</p>
            <ul>
              {histories.slice(0, 4).map((h) => (
                <li key={h.id}>
                  <span>{POINT_TYPE_LABEL[h.type]}</span>
                  <span>{h.memo}</span>
                  <span>{formatPoint(h.amount)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
}
