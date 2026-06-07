import { formatPoint, formatSignedPoint } from '../../utils/formatPoint';
import { POINT_TYPE } from '../../utils/constants';

// Shows the user's point balance and most recent charge / use.
export default function PointBalanceCard({ balance, histories }) {
  const lastCharge = histories.find(
    (h) => h.type === POINT_TYPE.CHARGE || h.type === POINT_TYPE.EVENT
  );
  const lastUse = histories.find((h) => h.type === POINT_TYPE.USE);

  return (
    <section className="point-card">
      <p className="point-card-label">보유 포인트</p>
      <p className="point-card-balance">{formatPoint(balance)}</p>
      <div className="point-card-recent">
        {lastCharge && (
          <span>최근 충전 {formatSignedPoint(lastCharge.amount)}</span>
        )}
        {lastUse && <span>최근 사용 {formatSignedPoint(lastUse.amount)}</span>}
      </div>
    </section>
  );
}
